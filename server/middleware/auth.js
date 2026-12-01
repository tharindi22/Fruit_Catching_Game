import { verifyToken } from '../utils/token.js'

export function readUser(req, res, next) {
  try {
    req.user = verifyToken(req.cookies.token)
  } catch {
    req.user = null
  }
  next()
}

export function requireLogin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: 'Please log in.' })
  next()
}
