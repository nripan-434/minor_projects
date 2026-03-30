import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'
import { AuthProvider } from './contexts/Authcontext'
import Login from './pages/Login'
import Addproducts from './pages/Addproducts'
import ProtectedRoutes from './components/ProtectedRoutes'
const App = () => {
  return (
    <div>

      <AuthProvider>
      <Navbar/>


    <Routes>

      <Route path='/' element={<ProtectedRoutes><Home /></ProtectedRoutes>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/addproducts' element={<Addproducts/>}/>
    </Routes>
    </AuthProvider>

    </div>
  )
}

export default App
