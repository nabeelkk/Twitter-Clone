import express from 'express'
import { protectedRoute } from '../middlewares/protectedRoute.js'
import { getUserProfile, followUnFollowUsers} from '../controllers/userControllers.js'


const route = express.Router()


route.get('/profile/:username',protectedRoute, getUserProfile)
// route.get('/suggested', getUsersProfile)
route.get('/follow/:id', protectedRoute, followUnFollowUsers)
// route.get('/update', getUsersProfile)


export default route