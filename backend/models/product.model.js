import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
   {
 name: {
    type: String,
    required: true, //if a user want create a product he should enter the name or error given
 },
 price: {
    type: Number,
    required: true,
 },
 image: {
    type: String,
    required: true,
 },
},
{
    timestamps: true, // createdAt, UpdatedAt
}
 );

const Product = mongoose.model("Product",productSchema);
//products - mongoose will create this

export default Product;