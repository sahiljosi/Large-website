const  productCollection = require("../models/product")  //import product model
  
const  queryCollection = require("../models/query")
const nodemailer = require("nodemailer")

const addadminProductController = async(req , res)=>{    //controller create
    //console.log(req.body)
   // console.log(req.file.filename)
    

                                             
  try {
   const PImage = req.file.filename
      const {Pname,Price,Cat} = req.body      //{product came name cat -catagory destructure fom}

        if (!Pname || !Price || !Cat) {      //condition this fill otherwise not require
         return res.status(400).json({ message: "All fileds are required" })  //status (400) code check

      }
      const record =   new productCollection({     ///store collection new keyword use

         productName:Pname,
  productPrice:Price,
  productCategory:Cat,
  productImage:PImage    //in data base save

      })
      await  record.save()
      res.status(200).json({ message: "Product added successfully." })    //status code for ok


  } catch (error) {
     res.status(500).json({ message: " Internal server error." })
    
  }
 }


 const getAllProductController = async(req,res)=>{
    try {
        const record =  await productCollection.find()  
        res.status(200).json({data:record})      
    } catch (error) {
        res.status(500).json({message:"internal server error"})
        
    }

 }
 const deleteProductController= async(req,res)=>{
   try {
       const productId = req.params.abc    //console.log(req.params.abc)    //id always come  abc id nikalana befor declar then use
 await  productCollection.findByIdAndDelete(productId)
     res.status(200).json({message:"Successfully delete."})
      
   } catch (error) {
      res.status(500).json({ message: " Internal server error." })
   }
  

   
 }
 const editValueDataController = async(req,res)=>{

   try {
      //console.log(req.params.abc)
      const productId = req.params.abc
   const record = await productCollection.findById(productId) //frontned show
   res.status(200).json({data:record})
      
   } catch (error) {
      res.status(500).json({message:"interval server error."})
   }
 }
 const productUpdateController = async(req,res)=>{
   try {

      // console.log(req.body)
  const {Pname,Pprice,Cat,Pstatus} =  req.body            //destructure fom 
   //console.log(req.params.abc)

   const productId = req.params.abc
  await productCollection.findByIdAndUpdate(productId,{      //1 argument  2>product id than whats are doing update 


      productName: Pname,
  productPrice: Pprice,
  productCategory: Cat,  // <-- ye line sahi hai
  productStatus:Pstatus,

   })
 //  res.save(200).json({message:"Successfully Update."})
 res.status(200).json({message:"Successfully Update."})

      
   } catch (error) {
        res.status(500).json({ message: " Internal server error." })
      
   }
   
 }

 const userAllQueryController =async(req,res)=>{
   try {
     const record = await  queryCollection.find()
     res.status(200).json({data:record}) //frontend come data
      
   } catch (error) {
           res.status(500).json({ message: " Internal server error." })
   }
 }

 const queryDeleteController = async(req,res)=>{
   try {
       //console.log(req.params.abc)
const queryId = req.params.abc
   await queryCollection.findByIdAndDelete(queryId)
   res.status(200).json({message:"Successfully Delete."})
      
   } catch (error) {
       res.status(500).json({ message: " Internal server error." })
   }
   
 }

 const querySingleDataController = async(req,res)=>{
  // console.log(req.params.abc)

  try {
   const queryId =req.params.abc   //now data send frontend
     const record = await queryCollection.findById(queryId)
     res.status(200).json({data:record})
   
  } catch (error) {
   
       res.status(500).json({ message: " Internal server error." })
   
  }

 }

// - const mailReplyController = (req,res)=>{

//    console.log(req.body)
//    console.log(req.params.abcs)
const mailReplyController = async (req,res) =>{
   try {
      // console.log(req.body)
  const {to,sub,body} = req.body
   //console.log(req.params.abc)
   const queryId = req.params.abc

   const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "sahilgautam3578@gmail.com",
    pass: "fnenujmxtqaefafu",
  },
});

 
  const info = transporter.sendMail({
    from: '"ShopBag" <sahilgautam3578@gmail.com>',                        //first email and second email
    to: to,
    subject:sub,
    text: body, 
    html:body, 
  });
    await  queryCollection.findByIdAndUpdate(queryId,{    //update unread update reasd
      queryStatus:"Read"
     })

         res.status(200).json({message:"Successfully reply."})

      
   } catch (error) {
       res.status(500).json({ message:" Internal server error." })
      
   }
   
   
}

   
 
   
 module.exports = {
    addadminProductController,              //then file go api require create
    getAllProductController,
    deleteProductController,
    editValueDataController,
    productUpdateController,
    userAllQueryController,
    queryDeleteController,
    querySingleDataController,
    mailReplyController
 }