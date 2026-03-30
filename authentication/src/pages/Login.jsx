import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
const Login = () => {
  const {loginUser} = useContext(AuthContext)
    const [formdata,setFormdata]=useState({
            email:'',
            password:''
    
        })
    
    
    const handleSubmit = (e) => {
        e.preventDefault()
      loginUser(formdata)
    }

    const handleinput = (e) => {
      const {name,value} = e.target
      setFormdata((prev) => ({...formdata,[name]:value}))
    }
  return (
    <div className='flex flex-col  h-screen justify-center items-center '>
        <div className=' bg-blue-400 p-8 w-[400px] flex flex-col rounded-xl  hover:shadow-xl' >
            <h1 className='font-bold ml-33 mb-6'>Login/Sign in</h1>
            <form onSubmit={handleSubmit} action="" className='flex flex-col gap-5'>
            <input name='email' value={formdata.email} onChange={handleinput} className='outline-0 border-2 border-amber-50 p-2 rounded-xl font-light'type="text" placeholder='Enter username' />
            <input name='password' value={formdata.password} onChange={handleinput} className='outline-0 border-2 border-amber-50 p-2 rounded-xl  font-light'type="text" placeholder='Enter password' />
            <button className='bg-white rounded-xl w-50 p-2'>Login</button>
            </form>
        </div>
      
    </div>
  )
}

export default Login
