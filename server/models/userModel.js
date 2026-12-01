import db from '../config/db.js'

export async function findByEmail(email) {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
  return rows[0]
}

export async function createUser(name, email, passwordHash = null) {
  const [result] = await db.query(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  )
  return result.insertId
}

export async function saveResetToken(userId, tokenHash, expires) {
  await db.query(
    'UPDATE users SET reset_token_hash = ?, reset_expires_at = ? WHERE id = ?',
    [tokenHash, expires, userId]
  )
}

export async function findByResetToken(tokenHash) {
  const [rows] = await db.query(
    'SELECT id, reset_expires_at FROM users WHERE reset_token_hash = ?',
    [tokenHash]
  )
  return rows[0]
}

export async function updatePassword(userId, passwordHash) {
  await db.query(
    'UPDATE users SET password_hash = ?, reset_token_hash = NULL, reset_expires_at = NULL WHERE id = ?',
    [passwordHash, userId]
  )
}