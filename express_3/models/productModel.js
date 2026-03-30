import mongoose from "mongoose";



const productSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    details:{
        type:String,
        required:true

    }
})


const productModel = mongoose.model('product',productSchema)
export default productModel