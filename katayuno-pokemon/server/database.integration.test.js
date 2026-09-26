import 'dotenv/config'
import { randomUUID } from 'node:crypto'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAuthRepository, createPool, migrateDatabase } from './database'

const databaseUrl = process.env.DATABASE_URL

describe.runIf(Boolean(databaseUrl))('PostgreSQL authentication repository', () => {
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
})
