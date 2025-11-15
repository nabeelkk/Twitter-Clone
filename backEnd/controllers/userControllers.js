import User from "../models/userModel.js"
import Notification from "../models/notificationModel.js"
import bcrypt from 'bcrypt'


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
        
        if(id === req.user._id.toString()){
            return res.status(400).json({error:"You cant follow yourself"})
        }
        if(!userToModify || !currentUser){
            return res.status(404).json({error:"User not found"})
        }
        
        const isFollowing = currentUser.following.includes(id)

        if(isFollowing){
            await User.findByIdAndUpdate(id, {$pull:{followers:req.user._id}})
            await User.findByIdAndUpdate(req.user._id, {$pull:{following:id}})
            res.status(200).json({message:"User Unfollowed successfully"})
        }else{
            await User.findByIdAndUpdate(id, {$push:{followers:req.user._id}})
            await User.findByIdAndUpdate(req.user._id,{$push:{following:id}})

            const newNotification = new Notification({
                type: "follow",
                from: req.user._id,
                to: userToModify._id
            })
            await newNotification.save()
            res.status(200).json({message:"user followed sucessfully"})

        }
    } catch (error) {
        console.log("followUnFollowUsers side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}

export const updateProfile = async(req,res)=>{
   const {fullname, email, username, currentPassword, newPassword, bio, link} = req.body
   let {profileImage, coverImage} = req.body

   const userId = req.user._id
   
   try {
    const user = await User.findById(userId)
    if(!user){
        return res.status(404).json({error:"user not found"})
    }
    if((!currentPassword && newPassword) || (!newPassword && currentPassword)){
        return res.status(400).json({error:"Provide both password and new password"})
    }

    if(currentPassword && newPassword){
        const ismatch = await bcrypt.compare(currentPassword, user.password)

        if(!ismatch){
            return res.status(400).json({error:"current password is incorrect"})
        }
        if(currentPassword.length < 6){
            return res.status(400).json({error:"password must be atleast 6 charecter"})
        }
        const salt = await bcrypt.genSalt(10)

        user.password = await bcrypt.hash(newPassword,salt)
    }

    if(profileImage){
        if(user.profileImage){
            await clodinary.uploader.destroy(user.profileImage.split('/').pop().split('.')[0])  
        }
        const uploadedProfileImage = await clodinary.uploader.upload(profileImage, {
            folder: "twitter/profileImages",
            transformation: [{width:150, height:150, crop:"fill"}]
        })
        profileImage = uploadedProfileImage.secure_url

    }
    if(coverImage){
        if(user.coverImage){
            await clodinary.uploader.destroy(user.coverImage.split('/').pop().split('.')[0])  
        }
        const uploadedCoverImage = await clodinary.uploader.upload(coverImage, {
            folder: "twitter/coverImages",
            transformation: [{width:800, height:200, crop:"fill"}]
        })
        coverImage = uploadedCoverImage.secure_url
    }
    user.fullname = fullname || user.fullname
    user.email = email || user.email
    user.username = username || user.username
    user.bio = bio || user.bio
    user.link = link || user.link
    user.profileImage = profileImage || user.profileImage
    user.coverImage = coverImage || user.coverImage

    await user.save()
    user.password = null;
    res.status(200).json({user, message:"Profile updated successfully"})

   } catch (error) {
    console.log("update user side :", error.message)
    res.status(500).json({error:"Internal server error"})
   }
}

export const getSuggestedUser = async(req,res)=>{
    try {
        const userId = req.user._id
        const userFollowedme = await User.findById(userId).select('following')

        const user = await User.aggregate([
            {
                $match:{
                    _id: {$ne:userId}
                }
            },
            {
                $sample:{size:10}
            }
        ])

        const filteredUser = user.filter(user=>!userFollowedme.following.includes(userId))
        const suggestedUser = filteredUser.slice(0,4)

        suggestedUser.forEach(user=>user.password = null)

        res.status(200).json(suggestedUser)
    } catch (error) {
        console.log("update user side :", error.message)
        res.status(500).json({error:"Internal server error"})
    }
}
