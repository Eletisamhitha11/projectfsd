const express = require("express")
const router = express.Router()
const User = require("../models/User")

// Get all users
router.get("/", async(req,res)=>{
    try{
        const users = await User.find()
        res.json(users)
    }catch(err){
        res.status(500).json(err)
    }
})

// Get user profile
router.get("/profile/:id", async(req,res)=>{
    try{
        const user = await User.findById(req.params.id)
        res.json(user)
    }catch(err){
        res.status(500).json(err)
    }
})

// Update XP
router.post("/xp", async(req,res)=>{
    try{

        const {userId, amount} = req.body

        const user = await User.findById(userId)

        user.xp += amount

        await user.save()

        res.json(user)

    }catch(err){
        res.status(500).json(err)
    }
})

module.exports = router