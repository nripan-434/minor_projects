import React, { useState } from 'react'

const Form = ({addusers,users}) => {
    const [name,setName]=useState('')
    const handleChange=(e)=>{
        setName(e.target.value)
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        addusers(name)
        console.log(users)

    }
  return (
    <form onSubmit={handleSubmit}>
      <input  onChange={handleChange} type="text" />
    <button>add user</button>
    </form>
  )
}

export default Form
