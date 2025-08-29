import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext=createContext(null)

const storecontextprovider=(props)=>{
      const [myadminData,setmyadmin]=useState(null)

      const getAdmindata=async()=>{
  try {
    const {data}=await axios.get(`${API_URL}/getadmin`,{
      headers:{
        Authorization:`Bearer ${localStorage.getItem('token')}`
      }
    })
    setmyadmin(data.adminData)
    console.log("user gotten well")
  } catch (error) {
    console.log("failde to get admin",error)
  }
}

useEffect(()=>{
getAdmindata
},[])

const contextValue={
    getAdmindata,
    myadminData
}
return(
    <StoreContext.Provider value={contextValue}>
       {props.children}
    </StoreContext.Provider>
)
}
export default storecontextprovider
