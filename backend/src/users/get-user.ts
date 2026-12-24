import type Database from 'better-sqlite3'
import { normalizeEmail } from './email.js'
import { UserNotFoundError } from './errors.js'
import type { PublicUser, UserRole } from './user.js'

export interface GetUserInput {
  idOrEmail: string
}

interface PublicUserRow {
  id: string
  email: string
  role: UserRole
  created_at: string
  updated_at: string
}

export function getUser(
  database: Database.Database,
  input: GetUserInput,
): PublicUser {
  const identifier = input.idOrEmail.trim()
  const email = identifier.includes('@') ? normalizeEmail(identifier) : ''
  const id = email ? '' : identifier.toLowerCase()

  const row = database
    .prepare(
      `
        SELECT id, email, role, created_at, updated_at
        FROM users
        WHERE id = @id OR email = @email
      `,
    )
    .get({ id, email }) as PublicUserRow | undefined

  if (!row) {
    throw new UserNotFoundError()
  }

  return {
    id: row.id,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
