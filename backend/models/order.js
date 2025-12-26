
const mongoose = require("mongoose"); 
 

const { model, Schema } = mongoose;

const orderSchema = new Schema({
     userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            require:true
        },
        orderId:String,
        paymentId:String,
        signature:String,
        
        amount:Number,
        status:{ type:String,default:"pending" },  // default value set pending
        createAt:{type:Date,default:Date.now()}
        
   
        
});

module.exports = model("order",orderSchema);   //then file store  than user file import
