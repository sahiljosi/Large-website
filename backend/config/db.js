 const mongoose =   require("mongoose") //mongodb connection


const connectDB = async()=>{  //async and await use time came time 
    try{
         await mongoose.connect(process.env.DB)  // .env file use process.env.DB
         console.log("db connected successfully") 

    }catch(error){
             console.log("conncetion failed")
    }
    

    
}
module .exports = {connectDB} // function make than exports {connectDB}-> multiple store dta than obj formet send