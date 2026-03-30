import React from 'react'
import { useContext } from 'react'
import { Authcontext } from '../contexts/Authcontext'
import { Navigate } from 'react-router-dom'
const ProtectedRoutes = ({children}) => {
    const {user} = useContext(Authcontext)
    

    if(!user){
        return <Navigate to={'/login'} />
    }else{
        return children
    }
    
  
}

export default ProtectedRoutes
