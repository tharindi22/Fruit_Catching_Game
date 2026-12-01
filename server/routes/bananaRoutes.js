import express from 'express'
import { getPuzzle, checkAnswer } from '../controllers/bananaController.js'

const router = express.Router()

router.get('/banana/puzzle', getPuzzle)
router.post('/banana/answer', checkAnswer)

export default router