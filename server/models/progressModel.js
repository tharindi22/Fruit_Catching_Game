/**
 * The initial boilerplate in this file were generated
 * with the assistance of Large Language Models (Claude and Deepseek).
 * See the README.md for full references.
 */
import db from '../config/db.js'

export async function getProgress(userId) {
  await db.query('INSERT IGNORE INTO progress (user_id) VALUES (?)', [userId])
  const [[row]] = await db.query(
    `SELECT p.unlocked_level,
            (SELECT COALESCE(MAX(score), 0) FROM scores WHERE user_id = p.user_id) AS best_score
     FROM progress p WHERE p.user_id = ?`,
    [userId]
  )
  return row
}

export async function saveScore(userId, level, score) {
  await db.query('INSERT INTO scores (user_id, level, score) VALUES (?, ?, ?)', [
    userId,
    level,
    score,
  ])
}

export async function unlockLevel(userId, level) {
  await db.query(
    'UPDATE progress SET unlocked_level = GREATEST(unlocked_level, ?) WHERE user_id = ?',
    [level, userId]
  )
}

export async function getTopScores() {
  const [rows] = await db.query(
    `SELECT SUBSTRING_INDEX(u.name, ' ', 1) AS player, MAX(s.score) AS best
     FROM scores s JOIN users u ON u.id = s.user_id
     GROUP BY u.id, u.name
     ORDER BY best DESC
     LIMIT 5`
  )
  return rows
}