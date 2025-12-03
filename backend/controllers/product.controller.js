import Product from "../models/product.model.js";
import mongoose from "mongoose";

export const getProducts = async (req,res) => {
    try {
        const products = await Product.find({});
        res.status(200).json({success: true,data: products});
    }
    catch(error) {
        console.log("Error in fetching products:", error.message);
        res.status(500).json({success: false,message: "Server Error"});
    }

};
export const createProduct = async (req,res)=>//request and response
{
  const product = req.body; //user will send this data
  //res.send(data.products);
  if(!product.name || !product.price || !product.image)
  {
    return res.status(400).json({success:false, message: "Please provide all fields"});
  }
  const newProduct = new Product(product);//Product from product.model.js

  try{
    await newProduct.save();
    res.status(201).json({success: true, data: newProduct});

  }catch(error)
  {
    console.error("Error in Create Product:", error.message);
    res.status(500).json({success:false,message:"Server Error" });//500 internal sever error

  }
};

export const updateProduct = async(req,res)=>
{
  const { id } = req.params; //req.params is an object in JavaScript, specifically within the context of Node.js with the Express.js framework. It is used to access route parameters, which are dynamic values embedded directly within the URL path.
  const product = req.body; //name image or price what the user want to update //req.body refers to the data sent in the body of an HTTP request, typically used for POST and PUT requests. It allows you to access key-value pairs of data submitted
  if(!mongoose.Types.ObjectId.isValid(id))
  {
    return res.status(404).json({success:false,message:"Invalid Product Id"});
  }
  try {
    const updatedProduct = await Product.findByIdAndUpdate(id,product,{new:true});//By default, findOneAndUpdate() returns the document as it was before update waslied. If you set new: true, findOneAndUpdate() will instead give you the object after update waslied.
    res.status(200).json({success:true,data:updatedProduct});
  } catch (error) {
    res.status(500).json({success: false,message: "Server Error"});
  }
};

export const deleteProduct = async (req, res)=>{
 const{id} = req.params;
 if(!mongoose.Types.ObjectId.isValid(id))
  {
    return res.status(404).json({success:false,message:"Invalid Product Id"});
  }

 try{
  await Product.findByIdAndDelete(id);
  res.status(200).json({success: true,message: "Product deleted"});
 }
 catch(error) {
  console.log("error in deleting product:",error.message);
  res.status(500).json({success: false,message: "Server Error"});
 }
};