import { buildServer } from './app.js'
import { loadConfig } from './config.js'
import { createAuthRepository, createPool, migrateDatabase } from './database.js'

const config = loadConfig()
const pool = createPool(config.databaseUrl)

await migrateDatabase(pool)
await createAuthRepository(pool).deleteExpiredSessions()

const app = await buildServer({
  config,
  logger: true,
  repository: createAuthRepository(pool),
})

const shutdown = async () => {
  await app.close()
  await pool.end()
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

await app.listen({ host: config.host, port: config.port })
