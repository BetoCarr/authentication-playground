import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test, { type TestContext } from 'node:test'
import argon2 from 'argon2'
import type Database from 'better-sqlite3'
import { openDatabase } from '../../src/db/database.js'
import { createUser } from '../../src/users/create-user.js'
import { EmailAlreadyExistsError } from '../../src/users/errors.js'

interface StoredUser {
  id: string
  email: string
  password_hash: string
  role: string
  created_at: string
  updated_at: string
}

function createTestDatabase(testContext: TestContext): Database.Database {
  const directory = mkdtempSync(join(tmpdir(), 'auth-playground-users-'))
  const database = openDatabase(join(directory, 'users.sqlite'))

  testContext.after(() => {
    database.close()
    rmSync(directory, { recursive: true, force: true })
  })

  return database
}

test('creates a normalized user with the USER role and timestamps', async (t) => {
  const database = createTestDatabase(t)

  const user = await createUser(database, {
    email: '  Test.User@Example.COM  ',
    password: 'test-password',
  })

  assert.equal(user.email, 'test.user@example.com')
  assert.equal(user.role, 'USER')
  assert.match(
    user.id,
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  )
  assert.equal(user.createdAt, user.updatedAt)
  assert.equal(new Date(user.createdAt).toISOString(), user.createdAt)
  assert.deepEqual(Object.keys(user).sort(), [
    'createdAt',
    'email',
    'id',
    'role',
    'updatedAt',
  ])

  const stored = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(user.id) as StoredUser

  assert.equal(stored.email, user.email)
  assert.equal(stored.role, 'USER')
  assert.equal(stored.created_at, user.createdAt)
  assert.equal(stored.updated_at, user.updatedAt)
})

test('stores the password as an Argon2id hash and verifies it', async (t) => {
  const database = createTestDatabase(t)
  const password = 'another-test-password'

  const user = await createUser(database, {
    email: 'hash@example.com',
    password,
  })

  const stored = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(user.id) as StoredUser

  assert.notEqual(stored.password_hash, password)
  assert.match(stored.password_hash, /^\$argon2id\$/)
  assert.equal(await argon2.verify(stored.password_hash, password), true)
  assert.equal(JSON.stringify(user).includes(stored.password_hash), false)
})

test('rejects duplicate normalized emails without creating another user', async (t) => {
  const database = createTestDatabase(t)

  await createUser(database, {
    email: 'User@Example.com',
    password: 'first-password',
  })

  await assert.rejects(
    createUser(database, {
      email: '  user@example.com  ',
      password: 'second-password',
    }),
    EmailAlreadyExistsError,
  )

  const result = database
    .prepare('SELECT COUNT(*) AS count FROM users')
    .get() as { count: number }

  assert.equal(result.count, 1)
})
