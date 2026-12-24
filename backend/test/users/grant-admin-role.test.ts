import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test, { type TestContext } from 'node:test'
import type Database from 'better-sqlite3'
import { openDatabase } from '../../src/db/database.js'
import { createUser } from '../../src/users/create-user.js'
import {
  InvalidUserInputError,
  UserNotFoundError,
} from '../../src/users/errors.js'
import { grantAdminRole } from '../../src/users/grant-admin-role.js'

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

test('grants ADMIN to a USER identified by id and updates only role and updatedAt', async (t) => {
  const database = createTestDatabase(t)
  const oldTimestamp = '2020-01-01T00:00:00.000Z'

  const created = await createUser(database, {
    email: '  Grant.Target@Example.COM  ',
    password: 'grant-password',
  })
  const other = await createUser(database, {
    email: 'other@example.com',
    password: 'other-password',
  })

  database
    .prepare('UPDATE users SET created_at = ?, updated_at = ? WHERE id = ?')
    .run(oldTimestamp, oldTimestamp, created.id)

  const before = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(created.id) as StoredUser
  const otherBefore = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(other.id) as StoredUser

  const granted = grantAdminRole(database, { idOrEmail: created.id })

  const stored = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(created.id) as StoredUser
  const otherAfter = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(other.id) as StoredUser

  assert.equal(granted.id, created.id)
  assert.equal(granted.email, 'grant.target@example.com')
  assert.equal(granted.role, 'ADMIN')
  assert.equal(granted.createdAt, oldTimestamp)
  assert.notEqual(granted.updatedAt, oldTimestamp)
  assert.equal(new Date(granted.updatedAt).toISOString(), granted.updatedAt)
  assert.deepEqual(Object.keys(granted).sort(), [
    'createdAt',
    'email',
    'id',
    'role',
    'updatedAt',
  ])

  assert.equal(stored.role, 'ADMIN')
  assert.equal(stored.email, before.email)
  assert.equal(stored.password_hash, before.password_hash)
  assert.equal(stored.created_at, oldTimestamp)
  assert.equal(stored.updated_at, granted.updatedAt)
  assert.deepEqual(otherAfter, otherBefore)
})

test('grants ADMIN by normalized email', async (t) => {
  const database = createTestDatabase(t)

  const created = await createUser(database, {
    email: '  Email.Target@Example.COM  ',
    password: 'email-target-password',
  })

  const granted = grantAdminRole(database, {
    idOrEmail: '  EMAIL.TARGET@example.com  ',
  })

  const stored = database
    .prepare('SELECT role FROM users WHERE id = ?')
    .get(created.id) as { role: string }

  assert.equal(granted.id, created.id)
  assert.equal(granted.email, 'email.target@example.com')
  assert.equal(granted.role, 'ADMIN')
  assert.equal(stored.role, 'ADMIN')
})

test('keeps an existing ADMIN unchanged when granted again', async (t) => {
  const database = createTestDatabase(t)

  const created = await createUser(database, {
    email: 'already.admin@example.com',
    password: 'admin-password',
  })

  const firstGrant = grantAdminRole(database, { idOrEmail: created.id })
  const storedAfterFirstGrant = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(created.id) as StoredUser

  const secondGrant = grantAdminRole(database, {
    idOrEmail: '  ALREADY.ADMIN@example.com  ',
  })
  const storedAfterSecondGrant = database
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(created.id) as StoredUser

  assert.deepEqual(secondGrant, firstGrant)
  assert.equal(storedAfterFirstGrant.role, 'ADMIN')
  assert.deepEqual(storedAfterSecondGrant, storedAfterFirstGrant)
})

test('omits password and stored hash from the public result', async (t) => {
  const database = createTestDatabase(t)
  const password = 'private-password'

  const created = await createUser(database, {
    email: 'public-result@example.com',
    password,
  })

  const before = database
    .prepare('SELECT password_hash FROM users WHERE id = ?')
    .get(created.id) as { password_hash: string }
  const granted = grantAdminRole(database, { idOrEmail: created.id })
  const stored = database
    .prepare('SELECT password_hash FROM users WHERE id = ?')
    .get(created.id) as { password_hash: string }
  const serialized = JSON.stringify(granted)

  assert.equal(serialized.includes(password), false)
  assert.equal(serialized.includes(before.password_hash), false)
  assert.equal(stored.password_hash, before.password_hash)
  assert.deepEqual(Object.keys(granted).sort(), [
    'createdAt',
    'email',
    'id',
    'role',
    'updatedAt',
  ])
})

test('rejects nonexistent or invalid targets without modifying users', async (t) => {
  const database = createTestDatabase(t)
  await createUser(database, {
    email: 'existing@example.com',
    password: 'existing-password',
  })

  const before = database
    .prepare('SELECT * FROM users ORDER BY id')
    .all() as StoredUser[]

  assert.throws(
    () =>
      grantAdminRole(database, {
        idOrEmail: '00000000-0000-4000-8000-000000000000',
      }),
    UserNotFoundError,
  )
  assert.throws(
    () => grantAdminRole(database, { idOrEmail: 'missing@example.com' }),
    UserNotFoundError,
  )
  assert.throws(
    () => grantAdminRole(database, { idOrEmail: 'invalid-email@' }),
    InvalidUserInputError,
  )

  const after = database
    .prepare('SELECT * FROM users ORDER BY id')
    .all() as StoredUser[]

  assert.deepEqual(after, before)
})
