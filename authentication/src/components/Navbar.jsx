import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between p-3 bg-blue-400'>
      <div className="brand">
        <h1>Brand</h1>
      </div>
      <div className="flex gap-5">
        <Link to={'/'}>Login</Link>
        <Link to={'/register'}>Register</Link>
      </div>
    </div>
  )
}

export default Navbar
