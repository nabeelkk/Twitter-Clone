import Post from "../models/postModel.js"
import User from "../models/userModel.js"
import cloudinary from '../lib/config/cloudinary.js';
import Notification from "../models/notificationModel.js"


export const createPost = async (req, res) => {
    try {
        const {text} = req.body
        let img = req.body.img
        const userId = req.user._id

        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({error:"User not found"})
        }   

        if(!text && !img){
            return res.status(400).json({error:"Post cannot be empty"})
        }

        if(img){
            const uploadedRes = await cloudinary.uploader.upload(img)

            img = uploadedRes.secure_url 
        }   

        const newPost = new Post({
            user: userId,
            text,
            img
        })
        await newPost.save()
        res.status(201).json({message:"Post created successfully", post:newPost})

    } catch (error) {
        console.log("createPost side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const likeUnLikePost = async (req, res) => {
    try {
        const userId = req.user._id
        const postId = req.params.id

        const post = await Post.findById(postId)
        if(!post){
            return res.status(404).json({error:"Post not found"})
        }
        
        const isLiked = post.likes.includes(userId) 
        if(isLiked){
            await Post.updateOne({_id:postId},{$pull:{likes:userId}})
            await User.updateOne({_id:userId},{$pull:{likedPosts:postId}})
            res.status(200).json({message:"Post unliked successfully", post})
        }else{
            post.likes.push(userId) 
            await User.updateOne({_id:userId},{$push:{likedPosts:postId}})
            await post.save()

            const newNotification = new Notification({
                from:userId,
                to:post.user,
                type:"like",
            })
            await newNotification.save()
            return res.status(200).json({message:"Post liked successfully", post})
        }

    } catch (error) {
        console.log("likeUnLikePost side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const commentOnPost = async (req, res) => {
    try {
        const {text} = req.body
        const postId = req.params.id
        const userId = req.user._id

        if(!text){
            return res.status(400).json({error:"Text is required "})
        }

        const post = await Post.findById(postId)
        if(!post){
            return res.status(404).json({error:"Post not found"})
        }
        const newComment = {
            text,
            user: userId
        }
        post.comments.push(newComment)
        await post.save()
        res.status(200).json({message:"Comment added successfully", post})
    } catch (error) {
        console.log("CommentOnPost side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
        if(!post){
            return res.status(404).json({error:"Post not found"})
        }

        if(post.user.toString() !== req.user._id.toString()){
            return res.status(403).json({error:"You are not authorized to delete this post"})
        }
        if(post.img){
            const imgPublicId = post.img.split('/').pop().split('.')[0]
            await cloudinary.uploader.destroy(imgPublicId)
        }

        await Post.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"Post deleted successfully"})
    } catch (error) {
        console.log("deletePost side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({createdAt:-1}).populate({
            path:'user',
            select:'-password'
        })
        .populate({
            path:'comments.user',
            select:'-password'
        })

        if(posts.length === 0){
            return res.status(200).json([])
        }
        res.status(200).json(posts)
    } catch (error) {
        console.log("getAllPosts side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const getLikedPosts = async (req, res) => {
    try {
        const userId = req.params.id
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        const likedPosts = await Post.find({_id:{$in:user.likedPosts}})
        .populate({ path:'user', select:'-password' })
        .populate({ path:'comments.user', select:'-password' })
        .sort({createdAt:-1})

        res.status(200).json(likedPosts)
    } catch (error) {
        console.log("getLikedPosts side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const getFollowingPosts = async (req, res) => {
    try {
        const userId = req.user._id
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        const followingPosts = await Post.find({user:{$in:user.following}})
        .populate({ path:'user', select:'-password' })
        .populate({ path:'comments.user', select:'-password' })
        .sort({createdAt:-1})

        res.status(200).json(followingPosts)
    } catch (error) {
        console.log("getFollowingPosts side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}
export const getUserPosts = async (req, res) => {
    try {
        const{username} = req.params
        const user = await User.findOne({username})
        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        const userPosts = await Post.find({user:user._id})
        .populate({ path:'user', select:'-password' })
        .populate({ path:'comments.user', select:'-password' })
        .sort({createdAt:-1})

        res.status(200).json(userPosts)
    } catch (error) {
        console.log("getUserPosts side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}