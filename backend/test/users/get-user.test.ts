import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test, { type TestContext } from 'node:test'
import type Database from 'better-sqlite3'
import { openDatabase } from '../../src/db/database.js'
import { createUser } from '../../src/users/create-user.js'
import { UserNotFoundError } from '../../src/users/errors.js'
import { getUser } from '../../src/users/get-user.js'

function createTestDatabase(testContext: TestContext): Database.Database {
  const directory = mkdtempSync(join(tmpdir(), 'auth-playground-users-'))
  const database = openDatabase(join(directory, 'users.sqlite'))

  testContext.after(() => {
    database.close()
    rmSync(directory, { recursive: true, force: true })
  })

  return database
}

test('retrieves a persisted user by identifier', async (t) => {
  const database = createTestDatabase(t)
  const created = await createUser(database, {
    email: 'target@example.com',
    password: 'target-password',
  })

  const user = getUser(database, { idOrEmail: created.id })

  assert.deepEqual(user, created)
  assert.deepEqual(Object.keys(user).sort(), [
    'createdAt',
    'email',
    'id',
    'role',
    'updatedAt',
  ])
})

test('retrieves the same user by normalized email', async (t) => {
  const database = createTestDatabase(t)

  const created = await createUser(database, {
    email: '  Query.User@Example.COM  ',
    password: 'query-password',
  })
  await createUser(database, {
    email: 'other@example.com',
    password: 'other-password',
  })

  const user = getUser(database, {
    idOrEmail: '  QUERY.USER@example.com  ',
  })

  assert.deepEqual(user, created)
  assert.equal(user.email, 'query.user@example.com')
})

test('omits password and stored hash from the public result', async (t) => {
  const database = createTestDatabase(t)
  const password = 'private-password'

  const created = await createUser(database, {
    email: 'public-output@example.com',
    password,
  })

  const stored = database
    .prepare('SELECT password_hash FROM users WHERE id = ?')
    .get(created.id) as { password_hash: string }
  const user = getUser(database, { idOrEmail: created.email })
  const serialized = JSON.stringify(user)

  assert.equal(serialized.includes(password), false)
  assert.equal(serialized.includes(stored.password_hash), false)
  assert.deepEqual(Object.keys(user).sort(), [
    'createdAt',
    'email',
    'id',
    'role',
    'updatedAt',
  ])
})

test('rejects nonexistent identifiers and emails without returning another user', async (t) => {
  const database = createTestDatabase(t)
  await createUser(database, {
    email: 'existing@example.com',
    password: 'existing-password',
  })

  assert.throws(
    () =>
      getUser(database, {
        idOrEmail: '00000000-0000-4000-8000-000000000000',
      }),
    UserNotFoundError,
  )
  assert.throws(
    () => getUser(database, { idOrEmail: 'missing@example.com' }),
    UserNotFoundError,
  )
})
