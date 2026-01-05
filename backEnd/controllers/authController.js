import User from "../models/userModel.js";
import bcrypt from 'bcrypt'
import { generateTokenCookie } from "../lib/utils/genrateToken.js";

export const signup = async(req,res)=>{
    try {
        const {username,fullname,password,email} = req.body.email;
        console.log(req.body.email)
         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Enter valid email" });
        }

        if (!password || password.length < 6) {
        return res.status(400).json({ error: "Password must be minimum 6 letters" });
        }
        // const existingUser = await User.findOne({username})
        // if(existingUser){
        //     return res.status(400).json({error:"Username already taken"})
        // }
        const existingEmail = await User.findOne({email})
        if(existingEmail){
            return res.status(400).json({error:"Email already taken"})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User({username,fullname,password:hashedPassword,email})

        if(newUser){
            generateTokenCookie(newUser._id,res)
            await newUser.save()
            res.status(201).json({
                _id: newUser._id,
                fullname: newUser.fullname,
                email: newUser.email,
                username: newUser.username,
                followers: newUser.followers,
                following: newUser.following,
                profileImage: newUser.profileImage,
                coverImage: newUser.coverImage
            })
        }else{
            res.status(400).json({error:"Invalid user data"})
        }
        res.status(201).json({message:'Signup Successfull'})

    } catch (error) {
        console.log("signup side",error.message)
        res.status(500).json({ error:"Internal server error"})
    }
}

export const login = async (req,res)=>{
    try {
        const {email, password} = req.body.email
        console.log(req.body)
        const user = await User.findOne({email})
        const verifyPassWord = await bcrypt.compare(password,user?.password || "")

        if(!user || !verifyPassWord){
            return res.status(400).json({error:"invalid credential"})
        }

        generateTokenCookie(user._id, res)

        res.status(200).json({
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            username: user.username,
            followers: user.followers,
            following: user.following,
            profileImage: user.profileImage,
            coverImage: user.coverImage

        })

    } catch (error) {
        console.log("login side",error.message)
        res.status(500).json({ error:"Internal server error"})
    }
}

export const logout = (req,res)=>{
    try {
        res.cookie('jwt',"",{maxAge:0})
        res.status(200).json({message:"Logged out successfull"})
    } catch (error) {
        console.log("logout side",error.message)
        res.status(500).json({error:"Internal error"})
    }
}

export const    checkAuth =async (req,res)=>{  
    try {
        const user = await User.findById(req.user._id).select('-password')
        res.status(200).json({user})
    } catch (error) {
        console.log("check Auth side",error.message)
        res.status(500).json({error:"Internal Server Error"})
    }
}