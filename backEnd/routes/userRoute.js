import express from 'express'
import { protectedRoute } from '../middlewares/protectedRoute.js'
import { getUserProfile, followUnFollowUsers, updateProfile, getSuggestedUser} from '../controllers/userControllers.js'


const route = express.Router()


route.get('/profile/:username',protectedRoute, getUserProfile)
route.get('/suggested', protectedRoute, getSuggestedUser)
route.get('/follow/:id', protectedRoute, followUnFollowUsers)
route.post('/update', protectedRoute, updateProfile)


export default route