import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { Authcontext } from "./Authcontext"
import toast from "react-hot-toast"


const Protectedroutes = ({children})=>{
    const {user}=useContext(Authcontext)
   
   return user && user.admin==false && user.type=='jobseeker' ? children :<Navigate to={'/'} replace />
        

}
export default Protectedroutes