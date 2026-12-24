import { createInterface } from 'node:readline'
import { openDatabase } from '../db/database.js'
import { InvalidUserInputError, UserNotFoundError } from '../users/errors.js'
import { getUser } from '../users/get-user.js'
import { grantAdminRole } from '../users/grant-admin-role.js'

class CliError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CliError'
  }
}

class ConfirmationDeclinedError extends Error {
  constructor() {
    super('Operación cancelada. No se realizó ningún cambio.')
    this.name = 'ConfirmationDeclinedError'
  }
}

function readConfirmation(prompt: string): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const readline = createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })
    let settled = false

    const finish = (callback: () => void): void => {
      if (settled) {
        return
      }

      settled = true
      readline.close()
      callback()
    }

    readline.once('SIGINT', () => {
      finish(() => reject(new ConfirmationDeclinedError()))
    })
    readline.once('close', () => {
      finish(() => reject(new ConfirmationDeclinedError()))
    })
    readline.question(prompt, (answer) => {
      finish(() => {
        const normalizedAnswer = answer.trim().toLowerCase()
        resolve(
          normalizedAnswer === 's' ||
            normalizedAnswer === 'sí' ||
            normalizedAnswer === 'si',
        )
      })
    })
  })
}

async function main(): Promise<void> {
  const [firstArgument, ...remainingArguments] = process.argv.slice(2)
  const argumentsWithoutSeparator =
    firstArgument === '--'
      ? remainingArguments
      : [firstArgument, ...remainingArguments]
  const [idOrEmail, ...extraArguments] = argumentsWithoutSeparator

  if (!idOrEmail || !idOrEmail.trim() || extraArguments.length > 0) {
    throw new CliError(
      'Uso: pnpm --filter backend user:grant-admin -- <id|email>',
    )
  }

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new CliError(
      'Este comando requiere una terminal interactiva para solicitar confirmación.',
    )
  }

  const database = openDatabase()

  try {
    const user = getUser(database, { idOrEmail })

    console.log(`ID: ${user.id}`)
    console.log(`Correo: ${user.email}`)
    console.log(`Rol actual: ${user.role}`)

    if (user.role === 'ADMIN') {
      console.log('El usuario ya tiene el rol ADMIN; no se modificarán sus datos.')
      return
    }

    const confirmed = await readConfirmation(
      '¿Confirmas otorgar el rol ADMIN? [s/N]: ',
    )

    if (!confirmed) {
      throw new ConfirmationDeclinedError()
    }

    const grantedUser = grantAdminRole(database, { idOrEmail: user.id })
    console.log(JSON.stringify(grantedUser, null, 2))
  } finally {
    database.close()
  }
}

void main().catch((error: unknown) => {
  if (error instanceof ConfirmationDeclinedError) {
    console.error(error.message)
    process.exitCode = 1
    return
  }

  if (
    error instanceof CliError ||
    error instanceof InvalidUserInputError ||
    error instanceof UserNotFoundError
  ) {
    console.error(error.message)
    process.exitCode = 1
    return
  }

  console.error('No se pudo otorgar el rol ADMIN.')
  process.exitCode = 1
})
