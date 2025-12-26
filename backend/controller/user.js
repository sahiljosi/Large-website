const userCollection = require("../models/views/user")

const bcrypt = require("bcrypt")
 

 
  const productCollection = require("../models/product")
  const queryCollection = require("../models/query")
   const cartCollection = require("../models/cart")
    const jwt =  require("jsonwebtoken")   //start jwt 
        const Razorpay = require("razorpay")
     const crypto = require("crypto") // use check signature
      //   const controller = require("../models/order")  // order model import
        const OrderCollection = require('../models/order');
const order = require("../models/order")

      
        const razorpay = new Razorpay({
         key_id:process.env.RAZORPAY_KEY_ID,   //order create 
         key_secret:process.env.RAZORPAY_KEY_SECRET  //order create
        })

    const OrderController = async(req,res)=>{
      // console.log(req.body)
      try {
          const {amount,currency,receipt} = req.body
      const options ={
         amount:amount*100,  //amount in the smallest currency unit
         currency,
         receipt,
      };

         const order =  await razorpay.orders.create(options)
         res.status(200).json(order)
         
      } catch (error) {
          res.status(500).json({ message: " Internal server error." }) 
         
      }
      
    }

    const verifyController = async(req,res)=>{
      try {
          const {
         razorpay_order_id,  //id get from frontend
         razorpay_payment_id, //payment id get from frontend
         razorpay_signature,  //signature get from frontend
         amount,  //amount get from frontend
         userID,  //userId get from frontend
      } = req.body 
   const hmac =  crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET)   // createhmac  any code create
      
   hmac.update(razorpay_order_id + "|" + razorpay_payment_id) 
     const generate_Signature = hmac.digest('hex')

     if(generate_Signature === razorpay_signature){   //signature check npm ->crypto
       const record = new orderCollection({
         userId:userID,
         orderId:razorpay_order_id,
         paymentId:razorpay_payment_id,
         signature:razorpay_signature,
         amount:amount,
         status:"paid",
      })
     await record.save()
     res.status(200).json({success:true,message:"Payment successfully"})


     }else{
      res.status(501).json({success:false,message:"Payment verify failed"})

     }
         
      } catch (error) {
         res.status(500).json({ message: " Internal server error." })
         
      }
      
      



    }

const regDataController = async (req, res) => { //create router for form    backend data send 

   try {
      const { fname, email, pass } = req.body

      if (!fname || !email || !pass) {      //condition this fill otherwise not require
         return res.status(400).json({ message: "All fileds are required" })  //status (400) code check

      }

      const emailExist = await userCollection.findOne
         ({ userEmail: email })

      if (emailExist) {
         return res.status(400).json({ message: "Email alredy register." })  //error status code
      }

      const hashPassword = await bcrypt.hash(pass, 10)    //password digts

      const record = new userCollection({
         userName: fname,   //username value   this is schema
         userEmail: email,
         // usePass:pass
         userPass: hashPassword,
      })
      await record.save()
      res.status(200).json({ message: "Successfully register." })    //status code for ok

   } catch (error) {
      res.status(500).json({ message: " Internal server error." })    //status code 500 bad error use 

   }
   //` console.log(req.body)


}
const loginDataController = async (req, res) => {
   try {
      const { loginEmail, loginPass } = req.body    //destructuring data 
      const userCheck = await userCollection.findOne({ userEmail: loginEmail }) //compaire email database

      if (!userCheck) {
         return res.status(400).json({ message: "User not found ." })  //error status code
      }

      const matchPass = await bcrypt.compare(loginPass, userCheck.userPass)

      if (!matchPass) {
         return res.status(400).json({ message: "invalid credientials." })  //error status code

      }

   const token = jwt.sign({id:userCheck._id},process.env.JWT_SECRET,{expiresIn:"2d"})  //data base id  second option secret key 
    // create token create in dotenv file expaire time set 2 day expaire
        
      res.status(200).json({
         message: "login successful",
         token:token,  // send token frontend
          data:userCheck //response for
      })  
      //ok status code      
   } catch (error) {
      res.status(500).json({ message: " Internal server error." })    //status code 500 bad error use

   }





}

const userProductController = async(req,res)=>{
   try {
      //console.log(req.query.category)
      const category = req.query.category
      let filter = {productStatus:"In-Stock"}
      if(category && category.toLowerCase()!=="all"){
         filter.productCategory = category.toLowerCase()

      }
        const record = await productCollection.find(filter)
    //const record = await productCollection.find({productStatus:"In-Stock"})
    res.status(200).json({data:record})   //frontend sent 
      
   } catch (error) {
      res.status(500).json({ message: " Internal server error." })  
      
   }
}

const userQueryController = async(req,res)=>{
   try {
    // console.log(req.body) //data came frontend for backend next destructure form
 const  {userName ,userEmail ,userQuery} = req.body //destructure form  then next create schema models folder  inside file create query.js  
  const record = new queryCollection({  //new data store new keyword use

  Name:userName,
  Email:userEmail,
  Query:userQuery,  // <-- ye line sahi hai 
 //queryStatus:"",

   }) 
   await  record.save()  
   res.status(200).json({message:"Successfully your query."})
   } catch (error) {
      res.status(500).json({message:"Internal server error."})
   }
  
}

const saveCartDataController = async (req,res)=>{
   try {
   //   console.log(req.body)
   const { userId ,  cartItems,totalPrice,totalQuantity} = req.body  //  userid data base id destructure fom
  
  let cart = await cartCollection.findOne({userId})
    if(cart){
      cart.cartItems = cartItems;
      cart.totalPrice = totalPrice;
      cart.totalQuantity = totalQuantity
      await cart.save()

    }else{
        cart = new cartCollection({
         userId:userId,
      cartItems:cartItems,
   totalPrice:totalPrice,
   totalQuantity:totalQuantity 

   }) 
    await cart.save()

    }

  
   // const cart = new cartCollection({
   //    cartItems:cartItems,
   // totalPrice:totalPrice,
   // totalQuantity:totalQuantity 

   // }) 
   //  await cart.save()
    res.status(200).json({message:"Cart save successfully"})
    
      
   } catch (error) {
    res.status(500).json({ message: " Internal server error." }) 
      
   }

}

const getCartController = async(req,res)=>{
   // console.log(req.params.id)
   try {
      const userId = req.params.id
         const cart = await cartCollection.findOne({userId})
          res.status(200).json(cart)
      
   } catch (error) {
       res.status(500).json({ message: " Internal server error." }) 
   }

}

const searchController = async (req,res)=>{
   // console.log(req.query.q)
   try {  //backend data outside 
      //searchworking code   
      const keyword = req.query.q 
      const result = await productCollection.find({       //instock product
         productName:{$regex:keyword,$options:"i"},  //option any pass for i
         productStatus:"In-Stock",

      })                 //.limit(1)     //limit(1)   one data come in the search baar  
      res.status(200).json({data:result})  //send to froontend
   } catch (error) {
       res.status(500).json({ message: " Internal server error." }) 
   }

}
module.exports = {
   regDataController,
   loginDataController,
   
   userProductController,
    userQueryController,
    saveCartDataController,
    searchController,
    getCartController,
    OrderController,
    verifyController
    

};