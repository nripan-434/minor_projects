import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import { Authprovider } from './context/Authcontext'
import Adminhome from './pages/Adminhome'
import Landing from './pages/Landing'
import Employerhome from './pages/Employerhome'
import Adminprotected from './context/Adminprotected'
import Protectedroutes from './context/Protectedroutes'
import Jobregister from './pages/Jobregister'
import Employerprotected from './context/Employerprotected'
import { Jobprovider } from './context/Jobcontext'

const App = () => {

  return (
    <div>
      <Authprovider>
        <Jobprovider>
          <Navbar />
          <Routes>
            <Route path='/register' element={<Register />} />
            <Route path='/login' element={<Login />} />
            <Route path='/home' element={<Protectedroutes><Home /></Protectedroutes>} />
            <Route path='/' element={<Landing />} />
            <Route path='/admin' element={<Adminprotected><Adminhome /></Adminprotected>} />
            <Route path='/employer' element={<Employerprotected><Employerhome /></Employerprotected>} />
            <Route path='/jobregister' element={<Jobregister />} />
          </Routes>
        </Jobprovider>
      </Authprovider>
    </div>
  )
}

export default App
