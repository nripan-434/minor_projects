import express from 'express'
import { addUser,deleteuser } from '../controllers/authController.js'
const router = express.Router()

router.post('/',addUser)
router.delete('/delete',deleteuser)

export default router
