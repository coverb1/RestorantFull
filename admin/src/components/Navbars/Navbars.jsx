import React, { useContext } from 'react'
import './Navbars.css'
import {assets} from '../../assets/assets'
import { StoreContext } from '../../context/storecontext'


const Navbars = () => {
  const {myadminData}=useContext(StoreContext)
  return (
    <div className='navbars-container'>
        <div className='navbars'>
<img src={assets.logo} alt="" className='logo' />
<h1 className='admin-panel'>{myadminData?myadminData.name:"Admin Panel"}</h1>
<img src={assets.user} alt=""  className='profile'/>
</div>
    </div>
  )
}
export default Navbars