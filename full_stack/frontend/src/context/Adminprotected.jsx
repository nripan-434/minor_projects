


import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { Authcontext } from "./Authcontext"
import toast from "react-hot-toast"


const Adminprotected = ({children})=>{
    const {user}=useContext(Authcontext)
    
   return  user && user.admin?children : <Navigate to={'/'} replace />
        

}
export default Adminprotected