// const mongoose =  require("mongoose")      

//     const {model,Schema} = mongoose   //2 item nikhalana in mongoose 1>module 2 >Schema

//  const userSchema = new Schema({
//         userName:{type:String ,require:true},   //username value   this is schema
//         userEmail:{type:String, require:true},
//         usePass:{type:String ,require:true} 
//     })
//     module. exports = model("user",userSchema)

const mongoose = require("mongoose");

const { model, Schema } = mongoose;

const userSchema = new Schema({
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPass: { type: String, required: true }  // <-- ye line sahi hai
});

module.exports = model("user", userSchema);
