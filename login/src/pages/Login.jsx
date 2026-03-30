import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { Authcontext } from '../contexts/Authcontext'
const Login = () => {
    const {checkusers}=useContext(Authcontext)
    const [logindata,setLogindata]=useState({
        name:'',
        password:'',
        
    })

    const handleinput=(e)=>{
        const {name,value}=e.target
        
        setLogindata(
            (prev)=>({...prev,[name]:value})
    )
console.log(logindata)}
    const handlesubmit=(e)=>{
        e.preventDefault()
        
        checkusers(logindata)
        setLogindata({
             name:'',
        password:''
        })
    }
    


  return (
    <div className='flex justify-center h-screen items-center bg-cover bg-[url(https://4kwallpapers.com/images/wallpapers/gradient-background-3840x2160-10974.jpg)] bg-yellow-00'>
            <form onSubmit={handlesubmit}  className='flex flex-col gap-4 shadow-xl p-6 rounded-xl'>
                <input onChange={handleinput} name='name' value={logindata.name} className='outline-0'type="text" placeholder='enter username' />
                <input onChange={handleinput} name='password' value={logindata.password} className='outline-0'type="text" placeholder='enter the password' />
                <button  className='bg-white p-3 rounded-xl'>Login</button>
            </form>
        </div>
    
 
  )
}

export default Login
