import express from'express'

import { addproducts,deleteproduct,getproducts,updateproduct } from '../controllers/productController.js'

const route = express.Router()

route.get('/',getproducts)
route.post('/addproducts',addproducts)
route.delete('/deleteproduct',deleteproduct)
route.put('/updateproduct',updateproduct)


export default route