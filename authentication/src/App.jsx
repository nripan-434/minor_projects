import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Register from './pages/Register'
import { AuthProvider } from './contexts/AuthContext'
import Home from './pages/Home'
import PrivateRoute from './components/PrivateRoute'
const App = () => {
  return (
    <div>
      <AuthProvider>
 <Navbar/>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/home' element={<PrivateRoute><Home /></PrivateRoute>}/>

      </Routes>
      </AuthProvider>
     
    </div>
  )
}

export default App
