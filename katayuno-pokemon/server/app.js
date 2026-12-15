import cookie from '@fastify/cookie'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import fastifyStatic from '@fastify/static'
import Fastify from 'fastify'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import {
  createSessionToken,
  hashPassword,
  hashSessionToken,
  normalizeEmail,
  verifyPassword,
} from './auth.js'
import { createLoginThrottle } from './loginThrottle.js'

const COOKIE_NAME = 'pokeapp_session'
const registerSchema = z.object({
  email: z.string().trim().email().max(254),
  name: z.string().trim().min(1).max(80),
  password: z.string().min(12).max(128),
}).strict()
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
}).strict()
const progressSchema = z.object({ captured: z.boolean() }).strict()
const DUMMY_PASSWORD_HASH = '$argon2id$v=19$m=19456,t=2,p=1$MTIzNDU2Nzg5MDEyMzQ1Ng$CvX8RmpHDwN92POvHQs5Ll/TCWz8QEhOMeKAPNbTuWA'

export async function buildServer({ config, repository, logger = false }) {
  const app = Fastify({ logger, bodyLimit: 16 * 1024, trustProxy: config.isProduction })
  const loginThrottle = createLoginThrottle()
  const cookieOptions = {
    httpOnly: true,
    maxAge: config.sessionTtlDays * 86_400,
    path: '/',
    sameSite: 'lax',
    secure: config.isProduction,
  }

  await app.register(cookie)
  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        baseUri: ["'self'"],
        connectSrc: ["'self'", 'https://pokeapi.co'],
        defaultSrc: ["'self'"],
        fontSrc: ["'self'", 'data:'],
        frameAncestors: ["'none'"],
        imgSrc: ["'self'", 'data:', 'https://pokeapi.co', 'https://raw.githubusercontent.com'],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        workerSrc: ["'self'"],
      },
    },
  })
  await app.register(rateLimit, { global: false })

  if (config.isProduction) {
    const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
    await app.register(fastifyStatic, { root: path.join(projectRoot, 'dist') })
  }

  app.get('/health', async () => ({ status: 'ok' }))

  app.addHook('onRequest', async (request, reply) => {
    if (!request.url.startsWith('/api/')) return
    reply.header('Cache-Control', 'no-store')

    if (request.method !== 'GET') {
      const origin = request.headers.origin
      if (origin && origin !== config.appOrigin) {
        return reply.code(403).send({ message: 'Solicitud no permitida.' })
      }
    }
  })

  app.post('/api/auth/register', {
    config: { rateLimit: { max: 5, timeWindow: '15 minutes' } },
  }, async (request, reply) => {
    const parsed = registerSchema.safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ message: formatValidationError(parsed.error) })

    const email = normalizeEmail(parsed.data.email)
    const passwordHash = await hashPassword(parsed.data.password)
    let user
    try {
      user = await repository.createUser({ email, name: parsed.data.name, passwordHash })
    } catch (error) {
      if (error.code === '23505') {
        return reply.code(409).send({ message: 'No se ha podido crear la cuenta con esos datos.' })
      }
      throw error
    }

    await startSession({ config, cookieOptions, reply, repository, user })
    return reply.code(201).send({ user })
  })

  app.post('/api/auth/login', {
    config: { rateLimit: { max: 10, timeWindow: '15 minutes' } },
  }, async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body)
    if (!parsed.success) return reply.code(400).send({ message: 'Correo o contraseña incorrectos.' })

    const email = normalizeEmail(parsed.data.email)
    if (!loginThrottle.consume(email)) {
      return reply.code(429).send({ message: 'Demasiados intentos. Espera unos minutos.' })
    }

    const credentials = await repository.findCredentialsByEmail(email)
    const passwordIsValid = await verifyPassword(credentials?.passwordHash ?? DUMMY_PASSWORD_HASH, parsed.data.password)
    if (!credentials || !passwordIsValid) {
      return reply.code(401).send({ message: 'Correo o contraseña incorrectos.' })
    }

    loginThrottle.clear(email)
    const user = toPublicUser(credentials)
    await startSession({ config, cookieOptions, reply, repository, user })
    return { user }
  })

  app.get('/api/auth/me', async (request, reply) => {
    const token = request.cookies[COOKIE_NAME]
    if (!token) return reply.code(401).send({ user: null })

    const user = await repository.findUserBySession(hashSessionToken(token, config.sessionSecret))
    if (!user) {
      reply.clearCookie(COOKIE_NAME, cookieOptions)
      return reply.code(401).send({ user: null })
    }
    return { user }
  })

  app.post('/api/auth/logout', async (request, reply) => {
    const token = request.cookies[COOKIE_NAME]
    if (token) await repository.deleteSession(hashSessionToken(token, config.sessionSecret))
    reply.clearCookie(COOKIE_NAME, cookieOptions)
    return reply.code(204).send()
  })

  app.get('/api/pokedex/progress', async (request, reply) => {
    const user = await authenticate(request, reply, repository, config)
    if (!user) return
    return { captured: await repository.listCapturedPokemon(user.id) }
  })

  app.put('/api/pokedex/progress/:pokemonId', async (request, reply) => {
    const user = await authenticate(request, reply, repository, config)
    if (!user) return
    const pokemonId = Number(request.params.pokemonId)
    const parsed = progressSchema.safeParse(request.body)
    if (!Number.isInteger(pokemonId) || pokemonId < 1 || pokemonId > 493 || !parsed.success) {
      return reply.code(400).send({ message: 'Estado de Pokédex no válido.' })
    }
    await repository.setPokemonCaptured({ captured: parsed.data.captured, pokemonId, userId: user.id })
    return { captured: parsed.data.captured, pokemonId }
  })

  app.setErrorHandler((error, request, reply) => {
    request.log.error({ err: error }, 'Unhandled request error')
    reply.code(500).send({ message: 'No hemos podido completar la operación.' })
  })

  return app
}

async function authenticate(request, reply, repository, config) {
  const token = request.cookies[COOKIE_NAME]
  if (!token) {
    reply.code(401).send({ message: 'Inicia sesión para guardar tu progreso.' })
    return null
  }
  const user = await repository.findUserBySession(hashSessionToken(token, config.sessionSecret))
  if (!user) {
    reply.code(401).send({ message: 'Tu sesión ha caducado. Vuelve a iniciar sesión.' })
    return null
  }
  return user
}

async function startSession({ config, cookieOptions, reply, repository, user }) {
  const token = createSessionToken()
  const tokenHash = hashSessionToken(token, config.sessionSecret)
  const expiresAt = new Date(Date.now() + config.sessionTtlDays * 86_400_000)
  await repository.createSession({ expiresAt, tokenHash, userId: user.id })
  reply.setCookie(COOKIE_NAME, token, cookieOptions)
}

function formatValidationError(error) {
  const field = error.issues[0]?.path[0]
  if (field === 'password') return 'La contraseña debe tener entre 12 y 128 caracteres.'
  if (field === 'name') return 'Escribe un nombre válido.'
  return 'Escribe un correo válido.'
}

function toPublicUser(user) {
  return {
    createdAt: user.createdAt,
    email: user.email,
    id: user.id,
    name: user.name,
  }
}
