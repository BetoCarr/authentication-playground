import { openDatabase } from '../db/database.js'
import { createUser } from '../users/create-user.js'
import {
  EmailAlreadyExistsError,
  InvalidUserInputError,
} from '../users/errors.js'

class CliError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CliError'
  }
}

class PromptCancelledError extends Error {
  constructor() {
    super('Operación cancelada.')
    this.name = 'PromptCancelledError'
  }
}

function readPassword(prompt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin
    const stdout = process.stdout
    let password = ''

    const cleanup = (): void => {
      stdin.off('data', onData)
      stdin.setRawMode(false)
      stdin.pause()
      stdout.write('\n')
    }

    const onData = (chunk: string): void => {
      for (const character of chunk) {
        if (character === '\u0003') {
          cleanup()
          reject(new PromptCancelledError())
          return
        }

        if (character === '\r' || character === '\n') {
          cleanup()
          resolve(password)
          return
        }

        if (character === '\u007f' || character === '\b') {
          password = Array.from(password).slice(0, -1).join('')
          continue
        }

        if (character >= ' ') {
          password += character
        }
      }
    }

    stdin.setEncoding('utf8')
    stdin.setRawMode(true)
    stdin.resume()
    stdin.on('data', onData)
    stdout.write(prompt)
  })
}

async function main(): Promise<void> {
  const [firstArgument, ...remainingArguments] = process.argv.slice(2)
  const argumentsWithoutSeparator =
    firstArgument === '--' ? remainingArguments : [firstArgument, ...remainingArguments]
  const [email, ...extraArguments] = argumentsWithoutSeparator

  if (!email || extraArguments.length > 0) {
    throw new CliError(
      'Uso: pnpm --filter backend user:create -- <email>',
    )
  }

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new CliError(
      'Este comando requiere una terminal interactiva para solicitar la contraseña.',
    )
  }

  const password = await readPassword('Contraseña: ')
  const database = openDatabase()

  try {
    const user = await createUser(database, { email, password })
    console.log(JSON.stringify(user, null, 2))
  } finally {
    database.close()
  }
}

void main().catch((error: unknown) => {
  if (error instanceof PromptCancelledError) {
    console.error(error.message)
    process.exitCode = 130
    return
  }

  if (
    error instanceof CliError ||
    error instanceof InvalidUserInputError ||
    error instanceof EmailAlreadyExistsError
  ) {
    console.error(error.message)
    process.exitCode = 1
    return
  }

  console.error('No se pudo crear el usuario.')
  process.exitCode = 1
})
