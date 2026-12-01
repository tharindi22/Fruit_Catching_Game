import express from 'express'
import { requireLogin } from '../middleware/auth.js'
import {
  showProgress,
  startGame,
  finishGame,
  showLeaderboard,
} from '../controllers/gameController.js'

const router = express.Router()

router.get('/progress', requireLogin, showProgress)
router.post('/game/start', startGame)
router.post('/game/finish', requireLogin, finishGame)
router.get('/leaderboard', showLeaderboard)

export default router