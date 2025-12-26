  const jwt = require("jsonwebtoken")    

  //create middleware for jwt token verify cantain request ,response,next

  const auth = (req,res,next)=>{
       const beareHeader =   req.headers.authorization  // get token from header
       
       if( !beareHeader ||  !beareHeader.startsWith("Bearer ")){  // if no token or not start bearer
            return res.status(401).json({message:"Unauthorized no token provided"})
       }
   const token =  beareHeader.split(" ")[1]  // split token get only token value
   try {
   const verifyUser =   jwt.verify(token,process.env.JWT_SECRET)  // verify token  secret key use
    req.user = verifyUser
    next()
   } catch (error) {
    return res.status(403).json({message:"Token is invalid  or expired"})
    
   }
  }

  const adminAuth = (req,res,next)=>{
     
  }


  module.exports = auth 