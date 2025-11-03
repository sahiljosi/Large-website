const userCollection = require("../models/views/user")

const bcrypt = require("bcrypt")
  const productCollection = require("../models/product")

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
      res.status(200).json({
         message: "login successful"
      })  //ok status code      
   } catch (error) {
      res.status(500).json({ message: " Internal server error." })    //status code 500 bad error use

   }





}

const userProductController = async(req,res)=>{
   try {
    const record = await productCollection.find({productStatus:"In-Stock"})
    res.status(200).json({data:record})   //frontend sent 
      
   } catch (error) {
      res.status(500).json({ message: " Internal server error." })  
      
   }
}
module.exports = {
   regDataController,
   loginDataController,
   userProductController

};