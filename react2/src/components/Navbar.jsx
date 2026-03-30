import Button from './Button'
import './Navbar.css'

import { useNavigate } from 'react-router-dom'
const Navbar=({isLoggedIn,setLoggedIn})=>{
   
    return <div className="flex justify-between p-2 h-20 items-center ">
        <div className="brand">
            <img className='' src="data:image/png;base64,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" alt="" />
        </div>
       
    
        {
            isLoggedIn ? <button className='btn' onClick={()=> setLoggedIn(false)
                
            }>logout</button> : ''
        }
        
    
        </div>
        
    
    }
export default Navbar