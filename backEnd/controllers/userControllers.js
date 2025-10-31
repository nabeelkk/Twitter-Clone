import User from "../models/userModel.js"




export const getUserProfile = async(req,res)=>{
    const {username} = req.params
    try {
        const user = await User.findOne({username}).select('-password')
        if(!user) return res.status(404).json({error:"User not found"})
        res.status(200).json({user})
    } catch (error) {
        console.log("getUserProfile side ", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const followUnFollowUsers = async(req,res)=>{
    try {
        const {id} = req.params
        const userToModify = await User.findById(id)
        const currentUser = await User.findById(req.user._id)
        
        if(id === req.user._id){
            return res.status(400).json({error:"You cant follow yourself"})
        }
        if(!userToModify || currentUser){
            return res.status(404).json({error:"User not found"})
        }

        const isFollowing = currentUser.following.includes(id)

        if(isFollowing){
            await User.findByIdAndUpdate(id, {$pull:{followers:req.user._id}})
            await User.findByIdAndUpdate(req.user._id, {$pull:{following:id}})
            res.status(200).json({message:"User Unfolowed successfully"})
        }else{
            await User.findByIdAndUpdate(id, {$push:{followers:req.user._id}})
            await User.findByIdAndUpdate(req.user._id,{$push:{following:id}})
            res.status(200).json({message:"user followed sucessfully"})
        }
    } catch (error) {
        console.log("followUnFollowUsers side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}