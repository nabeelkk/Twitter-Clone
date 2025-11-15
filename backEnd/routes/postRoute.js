import express from 'express'
import { protectedRoute } from '../middlewares/protectedRoute.js'
import {    createPost,
        likeUnLikePost,
        commentOnPost, 
        deletePost, 
        getAllPosts, 
        getLikedPosts, 
        getFollowingPosts, 
        getUserPosts
        } from '../controllers/postControllers.js'


const router = express.Router()  

router.get('/all', protectedRoute, getAllPosts)
router.get('/following', protectedRoute, getFollowingPosts)
router.get('/likes/:id', protectedRoute, getLikedPosts)
router.get('/user/:username', protectedRoute, getUserPosts)
router.post('/create', protectedRoute, createPost)
router.post('/like/:id', protectedRoute, likeUnLikePost)
router.post('/comment/:id', protectedRoute, commentOnPost)
router.delete('/delete/:id', protectedRoute, deletePost)

export default router