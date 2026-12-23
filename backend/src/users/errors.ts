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

export class UserNotFoundError extends Error {
  constructor() {
    super('No existe ningún usuario con ese identificador o correo electrónico.')
    this.name = 'UserNotFoundError'
  }
}
