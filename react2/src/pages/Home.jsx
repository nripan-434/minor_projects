import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Card from '../components/Card'
import '../components/card.css'

const Home = () => {
  const navigate=useNavigate()
  const [users,setUsers]=useState([])
  const getUsers=async()=>{
    let res=await axios.get('/employees.json')
    console.log(res.data)
    setUsers(res.data)
  }
  useEffect(()=>{
    getUsers()
  },[])
  
  return (
    
    <div >
      
      <div className='grid grid-cols-3 n  gap-5 '>
     {
      users.map((user)=>{
        return <Card user={user} key={user.id} />
      })
     }
    </div>
    </div>
  )
}

export default Home
