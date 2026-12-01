import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { readUser } from './middleware/auth.js'
import authRoutes from './routes/authRoutes.js'
import passwordRoutes from './routes/passwordRoutes.js'
import bananaRoutes from './routes/bananaRoutes.js'
import soundRoutes from './routes/soundRoutes.js'
import gameRoutes from './routes/gameRoutes.js'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use(readUser)

app.use('/api', authRoutes)
app.use('/api', passwordRoutes)
app.use('/api', bananaRoutes)
app.use('/api', soundRoutes)
app.use('/api', gameRoutes)

export default app