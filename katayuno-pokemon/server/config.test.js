import { describe, expect, it } from 'vitest'
import { loadConfig } from './config'

const validEnvironment = {
  APP_ORIGIN: 'http://localhost:5173/',
  DATABASE_URL: 'postgresql://user:password@localhost:5433/pokeapp',
  SESSION_SECRET: 'a-secure-session-secret-with-more-than-43-characters',
}

describe('server config', () => {
  it('normalizes safe defaults without exposing environment details', () => {
    expect(loadConfig(validEnvironment)).toMatchObject({
      appOrigin: 'http://localhost:5173',
      host: '127.0.0.1',
      isProduction: false,
      port: 3001,
      sessionTtlDays: 30,
    })
  })

  it('uses Railway PORT and public binding in production', () => {
    expect(loadConfig({ ...validEnvironment, NODE_ENV: 'production', PORT: '8080' })).toMatchObject({
      host: '0.0.0.0',
      isProduction: true,
      port: 8080,
    })
  })

  it('rejects missing secrets and invalid database URLs', () => {
    expect(() => loadConfig({ APP_ORIGIN: 'invalid' })).toThrow('Configuración de servidor inválida')
  })
})
