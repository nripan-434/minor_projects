import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import AuthRouter from './routes/authRoutes.js'
const app=express()
app.use(express.json())
dotenv.config()
app.use('/auth',AuthRouter)
mongoose.connect(
    process.env.MONGO_URI
)
.then(()=>{

console.log('database connected')

app.listen(5000,() =>{
    console.log('server running')
})

})

app.get('/',(req,res) => {
    res.send('Welcome')
})

