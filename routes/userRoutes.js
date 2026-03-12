const express=require('express');
const router=express.Router();
const User=require('../models/user');
const {jwtAuthMiddleware,generateToken}=require('../jwt');

router.post('/signup',async(req,res)=>{
    try{
        const user=new User(req.body);
        const response=await user.save();
        console.log("data saved");
        const payload={
            id:response._id
        }
        const token=generateToken(payload);
        console.log("token is:",token);
        res.status(201).json({response:response,token:token});
    }
    catch  (err){
        console.log("error in saving data",err);
        res.status(500).json({error:"Internal server error"});
    }
})


router.post('/login',async(req,res)=>{
    try{
        const {aadharCardNumber,password}=req.body;
        const user=await User.findOne({aadharCardNumber:aadharCardNumber});
        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({error:"Invalid aadhar card number or password"});
        }
        const payload={
            id:user._id,
        }
        const token=generateToken(payload);
        res.status(200).json({token:token});
    }
    catch(err){
        console.log("error in login",err);
        res.status(500).json({error:"Internal server error"});
    }
})
  //profile
  router.get('/profile',jwtAuthMiddleware,async(req,res)=>{
    try{
        const userData=req.user;
        const userId=userData.id;
        const user=await User.findById(userId);
        res.status(200).json({user});
    }
    catch(err){
        console.log("error in fetching profile",err);
        res.status(500).json({error:"Internal server error"});
    }
})


//update
router.put('/:profile/password',jwtAuthMiddleware,async(req,res)=>{
    try{
        const userId=req.user.id;
        const {currentPassword,newPassword}=req.body;
        const user=await User.findById(userId);
        if(!(await user.comparePassword(currentPassword))){
            return res.status(401).json({error:"Invalid current password"});
        }
        user.password=newPassword;
        await user.save();
        const response=await user.save();

        console.log("password updated successfully");
         res.status(200).json(response);
    }
    catch(err){
        console.log("error in updating data",err);
        res.status(500).json({error:"Internal server error"});
    }
})


module.exports=router;