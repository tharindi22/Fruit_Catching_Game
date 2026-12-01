import jwt from 'jsonwebtoken'
import { LOGIN_DAYS } from '../config/constants.js'

export function setLoginCookie(res, user) {
  const token = jwt.sign(
    { id: user.id, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: LOGIN_DAYS + 'd' }
  )
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: LOGIN_DAYS * 24 * 60 * 60 * 1000,
  })
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}