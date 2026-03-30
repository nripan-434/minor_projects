import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
const Register = () => {
    const navigate = useNavigate()
    const {registerUser} = useContext(AuthContext)
    const [formdata,setFormdata]=useState({
        name:'',
        email:'',
        password:''

    })
    const handleinput=(e)=>{
        const {name,value}=e.target
        setFormdata((prev) => ({...prev,[name]:value}))
        
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!formdata.name || !formdata.email || !formdata.password){
            return alert('Fill all info')
        }
        registerUser(formdata)
        setFormdata({
        name:'',
        email:'',
        password:''

    })

    }
    
  return (
        
      <div className='flex flex-col h-screen justify-center items-center'>
        <div className='bg-blue-400 w-[500px] p-9 rounded-xl shadow-xl flex flex-col items-center'>
    <h1 className='font-mono'>Register</h1>
    <form onSubmit={handleSubmit} action="" className='flex flex-col'>
        <input onChange={handleinput} name='name' value={formdata.name}  type="text" placeholder='Enter user name' />
        <input onChange={handleinput} name='email' value={formdata.email} type="text" placeholder='Enter email' />
        <input onChange={handleinput} name='password' value={formdata.password} type="text" placeholder='create password' />
        <button>Register</button>
    </form>

      </div>
    </div>
  )
}

export default Register
