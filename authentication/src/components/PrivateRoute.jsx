import React from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useContext } from 'react'
import { Navigate, replace } from 'react-router-dom'
const PrivateRoute = ({children}) => {
    const {user} = useContext(AuthContext)
  if(!user){
    return <Navigate to={'/'} replace/>
  }
  return children
  
}

export default PrivateRoute
