/**
 * The initial boilerplate in this file were generated
 * with the assistance of Large Language Models (Claude and Deepseek).
 * See the README.md for full references.
 */
import crypto from 'crypto'
import bcrypt from 'bcryptjs'
import {
  findByEmail,
  saveResetToken,
  findByResetToken,
  updatePassword,
} from '../models/userModel.js'
import { sendResetEmail } from '../services/mailService.js'

const sha256 = (text) => crypto.createHash('sha256').update(text).digest('hex')

export async function forgotPassword(req, res) {
  const email = String(req.body.email || '').trim()
  if (!/\S+@\S+\.\S+/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid email address.' })
  }

  try {
    const user = await findByEmail(email)

    if (user) {
      const token = crypto.randomBytes(32).toString('hex')
      const expires = new Date(Date.now() + 15 * 60 * 1000)
      await saveResetToken(user.id, sha256(token), expires)

      try {
        await sendResetEmail(email, process.env.CLIENT_URL + '/reset-password?token=' + token)
      } catch (err) {
        console.error('Could not send the email:', err.message)
      }
    }

    res.json({ message: 'If this email is registered, a reset link has been sent.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function resetPassword(req, res) {
  try {
    const token = String(req.body.token || '')
    const password = String(req.body.password || '')

    if (!token || !password) {
      return res.status(400).json({ message: 'Please fill in all fields.' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }

    const user = await findByResetToken(sha256(token))
    if (!user || new Date(user.reset_expires_at) < new Date()) {
      return res.status(400).json({ message: 'This reset link is invalid or has expired.' })
    }

    await updatePassword(user.id, await bcrypt.hash(password, 10))
    res.json({ message: 'Password changed. You can log in now.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}