import express from 'express'
import { getSounds } from '../controllers/soundController.js'

const router = express.Router()

router.get('/sounds', getSounds)

export default router