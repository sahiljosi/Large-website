const mongoose = require("mongoose");

const { model, Schema } = mongoose;

const productSchema = new Schema({
  productName: { type: String, required: true },
  productPrice: { type: String, required: true },
  productCategory: { type: String, required: true },  // <-- ye line sahi hai
  productStatus:{type:String,default:"Out-of-Stock"},
  productImage:{type:String,require:true}
});

module.exports = model("product", productSchema);
