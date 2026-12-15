import 'dotenv/config'
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAuthRepository, createPool, migrateDatabase } from './database'

const databaseUrl = process.env.DATABASE_URL

// Las pruebas que tocan PostgreSQL son opt-in para que `npm test` siga siendo
// determinista en CI y en máquinas que tengan un DATABASE_URL local pero no
// tengan el contenedor arrancado. Ejecútalas con `npm run test:integration`.
describe.runIf(Boolean(databaseUrl) && process.env.RUN_INTEGRATION_TESTS === '1')('PostgreSQL authentication repository', () => {
  let pool
  let repository
  const email = `integration-${randomUUID()}@example.test`

  beforeAll(async () => {
    pool = createPool(databaseUrl)
    await migrateDatabase(pool)
    repository = createAuthRepository(pool)
  })

  afterAll(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [email])
    await pool.end()
  })

  it('persists a user and resolves an unexpired session', async () => {
    const user = await repository.createUser({ email, name: 'Integration', passwordHash: 'test-hash' })
    await repository.createSession({
      expiresAt: new Date(Date.now() + 60_000),
      tokenHash: 'a'.repeat(64),
      userId: user.id,
    })

    expect(await repository.findCredentialsByEmail(email.toUpperCase())).toMatchObject({
      email,
      name: 'Integration',
      passwordHash: 'test-hash',
    })
    expect(await repository.findUserBySession('a'.repeat(64))).toMatchObject({ email })

    await repository.deleteSession('a'.repeat(64))
    expect(await repository.findUserBySession('a'.repeat(64))).toBeNull()
  })

  it('persists idempotent Pokedex progress', async () => {
    const credentials = await repository.findCredentialsByEmail(email)
    await repository.setPokemonCaptured({ captured: true, pokemonId: 405, userId: credentials.id })
    await repository.setPokemonCaptured({ captured: true, pokemonId: 405, userId: credentials.id })
    expect(await repository.listCapturedPokemon(credentials.id)).toContain(405)
    await repository.setPokemonCaptured({ captured: false, pokemonId: 405, userId: credentials.id })
    expect(await repository.listCapturedPokemon(credentials.id)).not.toContain(405)
  })
})
