import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { Authcontext } from '../contexts/Authcontext'
const Navbar = () => {
  const {user, setUser}=useContext(Authcontext)
  return (
    <div className='flex justify-between p-3 bg-blue-200'>
      <div className=' rounded-xl border-4 border-white p-2 w-[200px] bg-yellow-200 hover:w-[150px] transition-normal duration-150'>
        <h1 className='font-bold '>Brand</h1>
      </div>
      <div className='flex gap-2 '>
        {user ? <button onClick={() => {
          setUser(null)
          localStorage.removeItem('user')
        }}>logout</button> :  
        <div className='flex gap-2'>
        <Link to={'/login'}>Login</Link>
        <Link to={'/register'}>Register</Link>
        </div>
        
        }
        
      </div>
    </div>
  )
}

export default Navbar
