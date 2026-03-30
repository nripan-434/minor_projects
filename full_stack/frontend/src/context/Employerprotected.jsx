import React, { useContext } from 'react'
import { Authcontext } from './Authcontext'
import { Navigate } from 'react-router-dom'

const Employerprotected = ({children}) => {
    const {user}=useContext(Authcontext)
  return user && user.admin==false && user.type == 'employer'? children:<Navigate to={'/'}/>
}

export default Employerprotected
