import argon2 from 'argon2'
import { randomUUID } from 'node:crypto'
import type Database from 'better-sqlite3'

export type UserRole = 'USER' | 'ADMIN'

export interface CreateUserInput {
  email: string
  password: string
}

export interface PublicUser {
  id: string
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export class InvalidUserInputError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'InvalidUserInputError'
  }
}

export class EmailAlreadyExistsError extends Error {
  constructor() {
    super('Ya existe un usuario con ese correo electrónico.')
    this.name = 'EmailAlreadyExistsError'
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/

function normalizeEmail(email: string): string {
  const normalizedEmail = email.trim().toLowerCase()

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    throw new InvalidUserInputError('El correo electrónico no es válido.')
  }

  return normalizedEmail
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
