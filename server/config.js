import 'dotenv/config'
import { z } from 'zod'

const configSchema = z.object({
  API_PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  APP_ORIGIN: z.string().url(),
  DATABASE_URL: z.string().url().startsWith('postgresql://'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  SESSION_SECRET: z.string().min(43),
  SESSION_TTL_DAYS: z.coerce.number().int().min(1).max(90).default(30),
})

export function loadConfig(environment = process.env) {
  const result = configSchema.safeParse({
    ...environment,
    API_PORT: environment.PORT ?? environment.API_PORT,
  })
  if (!result.success) {
    const fields = result.error.issues.map((issue) => issue.path.join('.')).join(', ')
    throw new Error(`Configuración de servidor inválida: ${fields}`)
  }

  return {
    appOrigin: result.data.APP_ORIGIN.replace(/\/$/, ''),
    databaseUrl: result.data.DATABASE_URL,
    host: result.data.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1',
    isProduction: result.data.NODE_ENV === 'production',
    port: result.data.API_PORT,
    sessionSecret: result.data.SESSION_SECRET,
    sessionTtlDays: result.data.SESSION_TTL_DAYS,
  }
}
