const  productCollection = require("../models/product")  //import product model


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
   
 module.exports = {
    addadminProductController,              //then file go api require create
    getAllProductController,
    deleteProductController,
    editValueDataController,
    productUpdateController
 }