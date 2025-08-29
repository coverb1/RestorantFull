import React from 'react'
import './Sidebars.css'
import {assets} from '../../assets/assets'
import { NavLink } from 'react-router-dom'
const Sidebars = () => {
  return (
    <div className='sidebar-container'>
      <div className="sidebar-options">
        <NavLink to="/add" className="sidebar-option">
          <img src={assets.add} alt="" />
          <p>Add Items</p>
        </NavLink>

        <NavLink to="/list" className="sidebar-option">
          <img src={assets.shoppingbag} alt="" />
          <p>List Items</p>
        </NavLink>

        <NavLink to="orders" className="sidebar-option">
          <img src={assets.shoppingbag} alt="" />
          <p>Orders</p>
        </NavLink>

      </div>
    </div>
  )
}

export default Sidebars