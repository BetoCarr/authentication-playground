import Database from 'better-sqlite3'
import { mkdirSync } from 'node:fs'
import { dirname, isAbsolute, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const backendRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const defaultDatabasePath = resolve(
  backendRoot,
  'data',
  'authentication-playground.sqlite',
)

export function resolveDatabasePath(
  configuredPath = process.env.DATABASE_PATH,
): string {
  if (!configuredPath) {
    return defaultDatabasePath
  }

  return isAbsolute(configuredPath)
    ? configuredPath
    : resolve(backendRoot, configuredPath)
}

export function openDatabase(
  databasePath = resolveDatabasePath(),
): Database.Database {
  mkdirSync(dirname(databasePath), { recursive: true })

  const database = new Database(databasePath)
  initializeSchema(database)

  return database
}

function initializeSchema(database: Database.Database): void {
  database.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'USER'
        CHECK (role IN ('USER', 'ADMIN')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `)
}
