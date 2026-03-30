import mongoose from "mongoose";
const authSchema=mongoose.Schema({
 name:{
    type:String,
    required:true,
    unique:true
 },
 email:{
    type:String,
    required:true,
    unique:true
 },
 password:{
    type:String,
    required:true
 }

})


const authModel=mongoose.model('users',authSchema) 
export default authModel