import React, { useEffect, useState } from 'react'
import './List.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { API_URL } from '../add/Add'
const List = () => {
  const [list,setlist]=useState([])
  const fetchlist=async()=>{
    const respond=await axios.get(`${API_URL}/getcart`)
    console.log(respond.data)
    try {
      setlist(respond.data.data)
    } catch (error) {
      toast.error("erro")
    }
  }
  useEffect(()=>{
fetchlist()
  },[])
  return (
    <div>List</div>
  )
}

export default List