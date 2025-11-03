  const express = require ("express")  
  const app  = express()
       const dotenv = require ("dotenv")
       dotenv.config() // env port must be write

       const apiRoutes = require("./router/api") //import for routes main file app.js


 
         const {connectDB} = require("./config/db") //mongodb db data import 

         const cors = require("cors")   //backned setup
         connectDB()

        //  app.use(express.static("/uploads"))  //static file create
        // app.use(express.static('public/uploads'))
        app.use('/uploads', express.static('public/uploads'));  //static file create


         
         app.use(cors())


       app.use(express.json()) //came output nodemon ->postman from data came in nodemon write main file
       app.use("/api",apiRoutes)


let port = process .env.PORT || 5000

  app.listen(port,()=>{
    console.log(`running port ${port}`)
  })