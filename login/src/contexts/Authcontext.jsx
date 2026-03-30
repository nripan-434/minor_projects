import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Authcontext=createContext()

export const AuthProvider=({children})=>{

    const [users,setUsers]=useState(JSON.parse(localStorage.getItem('users'))||[])
    const [user,setUser]=useState(JSON.parse(localStorage.getItem('user'))||null)
        useEffect(()=>{
            localStorage.setItem('users',JSON.stringify(users))
        },[users])
        useEffect(()=>{
            localStorage.setItem('user',JSON.stringify(user))
        },[user])
   
//     const getUsers = () => {
// let allusers = JSON.parse(localStorage.getItem('users'))
//         if(allusers){
//             setUsers(allusers)
//         }else{
//             setUsers([])
//         }
//     }
//     useEffect(() => {
//         getUsers()
//     },[setUsers])

    const addusers=(form)=>{
        const formusers={id:Date.now(),...form}
        const newusers=[...users,formusers]
        setUsers(newusers)
        
         console.log(users)
    }
    const navigate=useNavigate()
    const checkusers=(logindata)=>{
        const {name,password}=logindata
        
        let checkuser=users.find((x)=>{
            return x.name==name

            

            
            
        })
        if(!checkuser){
            console.log(checkuser)
            return alert('user not found')
            
        }
        setUser(checkuser)
        console.log(checkuser)
       
        
        navigate('/')


    }

    return <Authcontext.Provider value={{users,setUsers,user,setUser,addusers,checkusers}}>
        {children}
    </Authcontext.Provider>

}