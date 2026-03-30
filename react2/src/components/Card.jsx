import React from 'react'
import './card.css'
const Card = ({user}) => {
  return (
    <div className="cardcontainer">
    <div onClick={()=>{

    }} className='border p-3 rounded-md '>
        <h1>{user.first_name}{user.last_name}</h1>
        <h3>{user.position}</h3>
        <h4>{user.email}</h4>
      
    </div>
    </div>
  )
}

export default Card
