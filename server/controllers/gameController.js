/**
 * The initial boilerplate in this file were generated
 * with the assistance of Large Language Models (Claude and Deepseek).
 * See the README.md for full references.
 */
import { MAX_LEVEL, GUEST_MAX_LEVEL, MAX_SCORE } from '../config/constants.js'
import { getProgress, saveScore, unlockLevel, getTopScores } from '../models/progressModel.js'

export async function showProgress(req, res) {
  try {
    const progress = await getProgress(req.user.id)
    res.json({ unlockedLevel: progress.unlocked_level, bestScore: progress.best_score })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function startGame(req, res) {
  try {
    const level = Number(req.body.level)
    if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL) {
      return res.status(400).json({ message: 'Unknown level.' })
    }

    if (!req.user) {
      if (level > GUEST_MAX_LEVEL) {
        return res.status(403).json({ reason: 'guest', message: 'Create an account to play this level.' })
      }
      return res.json({ allowed: true, guest: true })
    }

    const progress = await getProgress(req.user.id)
    if (level > progress.unlocked_level) {
      return res.status(403).json({ reason: 'locked', message: 'This level is locked.' })
    }
    res.json({ allowed: true, guest: false })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function finishGame(req, res) {
  try {
    const level = Number(req.body.level)
    const score = Number(req.body.score)
    const completed = req.body.completed === true

    if (!Number.isInteger(level) || level < 1 || level > MAX_LEVEL) {
      return res.status(400).json({ message: 'Unknown level.' })
    }
    if (!Number.isInteger(score) || score < 0 || score > MAX_SCORE) {
      return res.status(400).json({ message: 'Invalid score.' })
    }

    const progress = await getProgress(req.user.id)
    if (level > progress.unlocked_level) {
      return res.status(403).json({ message: 'This level is locked.' })
    }

    await saveScore(req.user.id, level, score)
    if (completed && level < MAX_LEVEL) {
      await unlockLevel(req.user.id, level + 1)
    }
    res.json({ message: 'Saved.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function showLeaderboard(req, res) {
  try {
    res.json(await getTopScores())
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}