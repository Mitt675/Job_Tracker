const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../model/user')

router.post('/signup' , async (req,res) =>{
  try{
    const  {username , email , password } = req.body 
      if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields required' });
        }
  
  const isuserExist = await User.findOne({email})
  if(isuserExist){
    return res.status(409).json({message : 'user already exist'})
  }
  const hashedPwd = await bcrypt.hash(password , 10)
  const user = await User.create({
    username,email,password: hashedPwd
  })
  const token = jwt.sign({id: user._id},process.env.JWT_SECRET,{expiresIn : '1h'})
  res.status(201).json({success : true , token})  
  }
  catch(err){
    res.status(500).json({success : false , message : err.message})
  }
})

module.exports = router