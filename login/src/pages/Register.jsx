import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import { Authcontext } from '../contexts/Authcontext'
const Register = () => {
    const {addusers,users}=useContext(Authcontext)
    
    const [form,setForm]=useState({
        name:'',
        email:'',
        password:'',
        role:'user'
    })
    const handleinput=(e)=>{
        const {name,value} = e.target
        setForm((prev) => ({...prev,[name]:value}))
    }
    const handlesubmit=(e)=>{
        e.preventDefault()

        if(!form.name||!form.email||!form.password){
            return alert('fill the fields')
        }
        addusers(form)
        setForm({
             name:'',
        email:'',
        password:''
        })
        

    }
  return (
      <div className='bg-gray-200 flex justify-center h-screen items-center '>
    
        <div className='flex flex-col gap-5 border-5 border-white bg-blue-200 p-10 rounded-xl shadow-md hover:shadow-xl '>
        <h1>Register</h1>
        <form onSubmit={handlesubmit} action="" className='flex flex-col gap-4'>
            <input onInput={handleinput} className='outline-0' name='name' value={form.name} type="text" placeholder='Enter username' />
            <input onInput={handleinput} className='outline-0' name='email' value={form.email} type="text" placeholder='Enter the email' />
            <input onInput={handleinput} className='outline-0' name='password' value={form.password} type="text" placeholder='Create password' />
            <button>Register</button>

        </form>
        
      </div>
      {/* <div>
         {
          users?.map((x)=>{
            return <div key={x.id}>{x.name}</div>
          })
         }
        </div> */}
    </div>
  )
}

export default Register
