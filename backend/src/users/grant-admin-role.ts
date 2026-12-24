import type Database from 'better-sqlite3'
import { getUser } from './get-user.js'
import type { PublicUser } from './user.js'

export interface GrantAdminRoleInput {
  idOrEmail: string
}

export function grantAdminRole(
  database: Database.Database,
  input: GrantAdminRoleInput,
): PublicUser {
  const user = getUser(database, { idOrEmail: input.idOrEmail })

  if (user.role === 'ADMIN') {
    return user
  }

  const updatedAt = new Date().toISOString()

  database
    .prepare(
      `
        UPDATE users
        SET role = 'ADMIN', updated_at = @updatedAt
        WHERE id = @id
      `,
    )
    .run({
      id: user.id,
      updatedAt,
    })

  return {
    ...user,
    role: 'ADMIN',
    updatedAt,
  }
}
