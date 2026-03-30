import React from 'react'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import {  useNavigate } from 'react-router-dom'
import './login.css'
const Login = ({setLoggedIn}) => {

  return (

  
    <div className=' flex justify-center'>
      
   
       
            
        <button className="btn" onClick={()=>{
            setLoggedIn(true)
           
        }}>
            login</button>

      

    </div>
  )
}

export default Login
