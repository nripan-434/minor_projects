import axios from "axios";
import { createContext } from "react";

export const Jobcontext = createContext();
export const Jobprovider = ({children}) =>{
    const [joblist,setJoblist] = JSON.parse(localStorage.getItem('jobs'))||[]
    const alljobs = async () =>{
        const res =await axios.get('http://localhost:5000/job/getalljobs')
        setJoblist(res)
        console.log(joblist)
        
    }
    

    return <Jobcontext.Provider value={{alljobs}}>
        {children}
    </Jobcontext.Provider>
}