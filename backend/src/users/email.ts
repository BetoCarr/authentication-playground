import { InvalidUserInputError } from './errors.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+$/

export function normalizeEmail(email: string): string {
  const normalizedEmail = email.trim().toLowerCase()

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    throw new InvalidUserInputError('El correo electrónico no es válido.')
  }

  return normalizedEmail
}
