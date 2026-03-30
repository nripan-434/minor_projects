import React from 'react'
import Card from './Card'
import './gallery.css'
const Gallerys = ({users}) => {
  return (
    <div className='gallery'>
        {
            users.map((x)=>{
                return <Card  user={x}/>
            })
        }

      
    </div>
  )
}

export default Gallerys
