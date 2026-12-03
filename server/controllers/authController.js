/**
 * The initial boilerplate in this file were generated
 * with the assistance of Large Language Models (Claude and Deepseek).
 * See the README.md for full references.
 */
import bcrypt from 'bcryptjs'
import { googleClient } from '../config/google.js'
import { findByEmail, createUser } from '../models/userModel.js'
import { setLoginCookie } from '../utils/token.js'


export async function register(req, res) {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill in all fields.' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }
    if (await findByEmail(email)) {
      return res.status(409).json({ message: 'This email is already registered.' })
    }

    const passwordHash = await bcrypt.hash(password, 10) 
    const id = await createUser(name, email, passwordHash)

    setLoginCookie(res, { id, name })
    res.status(201).json({ message: 'Account created.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter your email and password.' })
    }

    const user = await findByEmail(email)

    if (!user || !user.password_hash) {
      return res.status(401).json({ message: 'Wrong email or password.' })
    }
    const ok = await bcrypt.compare(password, user.password_hash)
    if (!ok) {
      return res.status(401).json({ message: 'Wrong email or password.' })
    }

    setLoginCookie(res, user)
    res.json({ message: 'Logged in.' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error. Please try again.' })
  }
}

export async function googleLogin(req, res) {
  try {
    const { credential } = req.body
    if (!credential) {
      return res.status(400).json({ message: 'Google token is missing.' })
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    })
    const { email, name, email_verified } = ticket.getPayload()

    if (!email_verified) {
      return res.status(401).json({ message: 'Your Google email is not verified.' })
    }

    let user = await findByEmail(email)
    if (!user) {
      const id = await createUser(name, email)
      user = { id, name }
    }

    setLoginCookie(res, user)
    res.json({ message: 'Logged in with Google.' })
  } catch (err) {
    console.error(err)
    res.status(401).json({ message: 'Google login failed. Please try again.' })
  }
}

export function logout(req, res) {
  res.clearCookie('token')
  res.json({ message: 'Logged out.' })
}

export function me(req, res) {
  if (!req.user) return res.status(401).json({ message: 'Not logged in.' })
  res.json({ id: req.user.id, name: req.user.name })
}