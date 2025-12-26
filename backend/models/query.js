const mongoose = require("mongoose");

const { model, Schema } = mongoose;

const querySchema = new Schema({
  Name: {type: String, require: true },
  Email: {type: String, require: true },
  Query: {type: String, require: true },  // <-- ye line sahi hai
  queryStatus:{type:String,default:"unread"}
 // productImage:{type:String,require:true}
});

module.exports = model("query", querySchema);   //then file store  than user file import
