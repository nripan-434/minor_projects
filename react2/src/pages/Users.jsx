import React, { useEffect } from 'react'

const Users = () => {
    const [data,setData]=useState([])
    const getData=async ()=>{
        let result=await axios.get('https://jsonplaceholder.typicode.com/users')
        console.log(result)
    }
    useEffect(()=>{
        getData()
    },[])
  return (
    <div>
        
      
    </div>
  )
}

export default Users
