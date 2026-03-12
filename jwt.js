const jwt=require('jsonwebtoken');

const jwtAuthMiddleware=(req,res,next)=>{

    const authorization=req.headers.authorization;
    if(!authorization) return res.status(401).json({error:"Token not provided"});


    const tokens= req.headers.authorization.split(' ')[1];
    if(!tokens) return res.status(401).json({error:"Unauthorized"});

    try{
        const decoded=jwt.verify(tokens,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch(err){
        return res.status(401).json({error:"Invalid token"});
    }
}

//genertse tokem
const generateToken=(userData)=>{
    return jwt.sign(userData,process.env.JWT_SECRET,{expiresIn:'2h'});
}

module.exports={jwtAuthMiddleware,generateToken};