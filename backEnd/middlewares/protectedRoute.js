import jwt from "jsonwebtoken"
import User from '../models/userModel.js'



export const protectedRoute = async(req,res,next)=>{
    try {
        const token = req.cookies.jwt
        if(!token){
            return res.status(401).json({error:"unAutherised: No token provided"})
        }

        const decode = jwt.verify(token,process.env.JWT_SECERT);

        if(!decode){
            return res.status(401).json({error:"unAutherised: Invalid token"})
        }

        const user = await User.findById(decode.userId).select('-password')
        if(!user){
            return res.status(404).json({error:"User not found"})
        }

        req.user = user
        next()
    } catch (error) {
        console.log("protectedRout middle error: ",error.message)
        res.status(500).json({error:"Internal server error"})
    }
}