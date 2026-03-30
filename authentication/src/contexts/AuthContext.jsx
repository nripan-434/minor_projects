import { createContext, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children}) => {

    

    const [users,setUsers] = useState(JSON.parse(localStorage.getItem('users')) || [])
    const [user,setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)
    const registerUser = (formdata) => {
        const newUser = {id:Date.now(),...formdata}
        const newUsers = [...users,newUser]
        setUsers(newUsers)
        localStorage.setItem('users',JSON.stringify(users))
        console.log(users)
    }

    const loginUser = (formdata) => {
        const {email,password} = formdata
        const usertofind = users.find((x) => x.email == email)
        if(!usertofind){
            return alert('User does not exist')
        }
        setUser(usertofind)
        localStorage.setItem('user',JSON.stringify(user));
    }

    return <AuthContext.Provider value={{user,users,setUser,setUsers,loginUser,registerUser}}>
        {children}
    </AuthContext.Provider>
}
