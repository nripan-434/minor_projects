import express from 'express'
import dotenv from 'dotenv'
import productRoute from './routes/productRoutes.js'
import mongoose from 'mongoose'
const app=express()
dotenv.config()
app.use(express.json())
app.use('/product',productRoute)

mongoose.connect(
    process.env.MONGO_URI
)
.then(()=>{


app.listen(5000,()=>{
    console.log("server running")
})
console.log('databse connected')





})
