import React from 'react'
import { useContext } from 'react'
import { Authcontext } from '../contexts/Authcontext'
const Home = () => {
  const {user}=useContext(Authcontext)
  return (
    <div className='p-5 bg-blue-100 border-t-6 border-white'>
     <h1 className='border-2 rounded-xl w-[200px] pl-4 bg-yellow-200  border-white'>Username: {user.name}</h1>
      Home
    </div>
  )
}

export default Home
