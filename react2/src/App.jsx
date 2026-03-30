import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Users from './pages/Users'




function App() {
     const [isLoggedIn,setLoggedIn]=useState(false)
return <div>
<Navbar   isLoggedIn={isLoggedIn} setLoggedIn ={setLoggedIn}/>
<Routes>

     <Route path='/' element={isLoggedIn ? <Home/> : <Login  setLoggedIn={setLoggedIn}/>  }/>
     <Route path='/users' element={<Users/>}/>
     </Routes>





 </div>

}

export default App
