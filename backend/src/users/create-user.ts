import argon2 from 'argon2'
import { randomUUID } from 'node:crypto'
import type Database from 'better-sqlite3'
import { normalizeEmail } from './email.js'
import {
  EmailAlreadyExistsError,
  InvalidUserInputError,
} from './errors.js'
import type { PublicUser, UserRole } from './user.js'

export interface CreateUserInput {
  email: string
  password: string
}

function isUniqueEmailConstraint(error: unknown): boolean {
  return (
    error instanceof Error &&
    'code' in error &&
    error.code === 'SQLITE_CONSTRAINT_UNIQUE'
  )
}

export async function createUser(
  database: Database.Database,
  input: CreateUserInput,
): Promise<PublicUser> {
  const email = normalizeEmail(input.email)

  if (input.password.length === 0) {
    throw new InvalidUserInputError('La contraseña no puede estar vacía.')
  }

  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
  })
  const id = randomUUID()
  const now = new Date().toISOString()
  const role: UserRole = 'USER'

  try {
    database
      .prepare(
        `
          INSERT INTO users (
            id,
            email,
            password_hash,
            role,
            created_at,
            updated_at
          ) VALUES (
            @id,
            @email,
            @passwordHash,
            @role,
            @createdAt,
            @updatedAt
          )
        `,
      )
      .run({
        id,
        email,
        passwordHash,
        role,
        createdAt: now,
        updatedAt: now,
      })
  } catch (error) {
    if (isUniqueEmailConstraint(error)) {
      throw new EmailAlreadyExistsError()
    }

    throw error
  }

  return {
    id,
    email,
    role,
    createdAt: now,
    updatedAt: now,
  }
}
