import express from 'express'
import { signup, login, logout, checkAuth } from '../controllers/authController.js'
import { protectedRoute } from '../middlewares/protectedRoute.js'

const router = express.Router()



router.get('/check', protectedRoute, checkAuth)
router.post('/signup', signup)
router.post('/login', login)
router.post('/logout', logout)



export default router