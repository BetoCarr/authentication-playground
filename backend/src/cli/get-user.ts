import { openDatabase } from '../db/database.js'
import { InvalidUserInputError, UserNotFoundError } from '../users/errors.js'
import { getUser } from '../users/get-user.js'

class CliError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CliError'
  }
}

function main(): void {
  const [firstArgument, ...remainingArguments] = process.argv.slice(2)
  const argumentsWithoutSeparator =
    firstArgument === '--'
      ? remainingArguments
      : [firstArgument, ...remainingArguments]
  const [idOrEmail, ...extraArguments] = argumentsWithoutSeparator

  if (!idOrEmail || !idOrEmail.trim() || extraArguments.length > 0) {
    throw new CliError('Uso: pnpm --filter backend user:get -- <id|email>')
  }

  const database = openDatabase()

  try {
    const user = getUser(database, { idOrEmail })
    console.log(JSON.stringify(user, null, 2))
  } finally {
    database.close()
  }
}

try {
  main()
} catch (error: unknown) {
  if (
    error instanceof CliError ||
    error instanceof InvalidUserInputError ||
    error instanceof UserNotFoundError
  ) {
    console.error(error.message)
    process.exitCode = 1
  } else {
    console.error('No se pudo obtener el usuario.')
    process.exitCode = 1
  }
}
