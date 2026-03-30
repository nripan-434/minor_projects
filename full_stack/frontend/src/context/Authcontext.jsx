import React, { useState } from "react";
import { createContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast'

import axios from 'axios'
export const Authcontext = createContext()

export const Authprovider = ({ children }) => {
    const navigate = useNavigate()
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null)
    const [token, setToken] = useState(JSON.parse(localStorage.getItem('token')) || null)
    useEffect(() => {
        localStorage.setItem('token', JSON.stringify(token))

    }, [token])
    useEffect(() => {
        localStorage.setItem('user', JSON.stringify(user))

    }, [user])
    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        navigate('/')


    }
    const regsubmit = async (form) => {
        const res = await axios.post('http://localhost:5000/users/register', form)
        if (res.data.message) {
            return toast.success(res.data.message)

        }
        return toast.error(res.data.error)
    }
    const loginsubmit = async (form) => {
        const res = await axios.post('http://localhost:5000/users/login', form)
        if (res.data.error) {
            return toast.error(res.data.error)
        }
        toast.success(res.data.message)
        setUser(res.data.currentuser)
        setToken(res.data.token)
        if (res.data.currentuser.admin) {
            navigate('/admin')
        }
        else if (res.data.currentuser.type == 'jobseeker') {
            navigate('/home')
        }
        else {
            navigate('/employer')
        }
    }
    const jobregister = async (form) => {
        const res = await axios.post('http://localhost:5000/job/jobreg', form)
        if (res.data.message) {
            toast.success(res.data.message)
        }
        else{
            toast.error(res.data.error)
        }
    }




    return <Authcontext.Provider value={{ user, logout, setToken, setUser, regsubmit, loginsubmit, jobregister }}>
        {children}
    </Authcontext.Provider>

}