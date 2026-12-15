import pg from 'pg'

const { Pool } = pg

export function createPool(databaseUrl) {
  return new Pool({
    connectionString: databaseUrl,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  })
}

export async function migrateDatabase(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
      name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80),
      password_hash text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_unique
      ON users (lower(email));

    CREATE TABLE IF NOT EXISTS sessions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash char(64) NOT NULL UNIQUE,
      created_at timestamptz NOT NULL DEFAULT now(),
      last_used_at timestamptz NOT NULL DEFAULT now(),
      expires_at timestamptz NOT NULL
    );

    CREATE INDEX IF NOT EXISTS sessions_user_id_index ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS sessions_expires_at_index ON sessions(expires_at);

    CREATE TABLE IF NOT EXISTS user_pokedex_progress (
      user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      pokemon_id smallint NOT NULL CHECK (pokemon_id BETWEEN 1 AND 493),
      captured_at timestamptz NOT NULL DEFAULT now(),
      PRIMARY KEY (user_id, pokemon_id)
    );
  `)
}

export function createAuthRepository(pool) {
  return {
    async createUser({ email, name, passwordHash }) {
      const result = await pool.query(
        `INSERT INTO users (email, name, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, email, name, created_at`,
        [email, name, passwordHash],
      )
      return mapUser(result.rows[0])
    },

    async findCredentialsByEmail(email) {
      const result = await pool.query(
        `SELECT id, email, name, password_hash, created_at
         FROM users
         WHERE lower(email) = lower($1)`,
        [email],
      )
      const row = result.rows[0]
      return row ? { ...mapUser(row), passwordHash: row.password_hash } : null
    },

    async createSession({ expiresAt, tokenHash, userId }) {
      await pool.query(
        `INSERT INTO sessions (user_id, token_hash, expires_at)
         VALUES ($1, $2, $3)`,
        [userId, tokenHash, expiresAt],
      )
    },

    async findUserBySession(tokenHash) {
      const result = await pool.query(
        `SELECT users.id, users.email, users.name, users.created_at
         FROM sessions
         JOIN users ON users.id = sessions.user_id
         WHERE sessions.token_hash = $1 AND sessions.expires_at > now()`,
        [tokenHash],
      )
      if (result.rows[0]) {
        await pool.query(
          `UPDATE sessions SET last_used_at = now()
           WHERE token_hash = $1 AND last_used_at < now() - interval '1 hour'`,
          [tokenHash],
        )
      }
      return result.rows[0] ? mapUser(result.rows[0]) : null
    },

    async deleteSession(tokenHash) {
      await pool.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash])
    },

    async deleteExpiredSessions() {
      await pool.query('DELETE FROM sessions WHERE expires_at <= now()')
    },

    async listCapturedPokemon(userId) {
      const result = await pool.query(
        'SELECT pokemon_id FROM user_pokedex_progress WHERE user_id = $1 ORDER BY pokemon_id',
        [userId],
      )
      return result.rows.map((row) => row.pokemon_id)
    },

    async setPokemonCaptured({ captured, pokemonId, userId }) {
      if (captured) {
        await pool.query(
          `INSERT INTO user_pokedex_progress (user_id, pokemon_id)
           VALUES ($1, $2) ON CONFLICT (user_id, pokemon_id) DO NOTHING`,
          [userId, pokemonId],
        )
      } else {
        await pool.query(
          'DELETE FROM user_pokedex_progress WHERE user_id = $1 AND pokemon_id = $2',
          [userId, pokemonId],
        )
      }
    },
  }
}

function mapUser(row) {
  return {
    createdAt: row.created_at,
    email: row.email,
    id: row.id,
    name: row.name,
  }
}
