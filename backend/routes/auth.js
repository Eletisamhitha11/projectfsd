const express = require("express")
const router = express.Router()

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const User = require("../models/User")

// REGISTER
router.post("/register", async (req,res)=>{

 try{

   const {username,email,password} = req.body

   const userExists = await User.findOne({email})

   if(userExists){
     return res.status(400).json({message:"User already exists"})
   }

   const hashedPassword = await bcrypt.hash(password,10)

   const user = new User({
     username,
     email,
     password:hashedPassword
   })

   await user.save()

   res.json({message:"User registered successfully"})

 }catch(err){
   res.status(500).json(err)
 }

})


// LOGIN
router.post("/login", async (req,res)=>{

 try{

   const {email,password} = req.body

   const user = await User.findOne({email})

   if(!user){
     return res.status(400).json({message:"User not found"})
   }

   const isMatch = await bcrypt.compare(password,user.password)

   if(!isMatch){
     return res.status(400).json({message:"Invalid password"})
   }

   const token = jwt.sign(
     {id:user._id},
     "learnverse_secret",
     {expiresIn:"1d"}
   )

   res.json({
     token,
     user
   })

 }catch(err){
   res.status(500).json(err)
 }

})

module.exports = router