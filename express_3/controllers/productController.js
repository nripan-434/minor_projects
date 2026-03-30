import productModel from "../models/productModel.js";



export const addproducts = async (req,res) => {
        const {name,price,details} = req.body

    const product = await productModel.create({
        name,price,details

    })
    res.json({message:'added successfully',product })

}




export const getproducts = async (req,res) => {
    const products = await productModel.find({ })
    res.json({products})

}
export const deleteproduct = async (req,res) => {
    const {id} = req.body
    const newproducts = await productModel.findByIdAndDelete({_id:id})
    res.json({message:"deleted successfully",newproducts})
}

export const updateproduct = async (req,res) => {
    const {id,price}=req.body
    const updatedproducts =await productModel.findByIdAndUpdate({_id:id},{price})
    const product = await productModel.find({_id:id})
    res.json({message:'updated successfully',updatedproducts})
}