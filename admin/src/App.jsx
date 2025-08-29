import React from 'react'
import Navbars from './components/Navbars/Navbars'
import Sidebars from './components/sidebars/Sidebars'
import { Routes,Route} from 'react-router-dom'
import Add from './pages/add/Add'
import List from './pages/list/List'
import Order from './pages/Orders/Order'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Navbars/>
      <hr />
      <div className='app-content'>
<Sidebars/>
<Routes>
  <Route path='/add' element={<Add/>}/>
  <Route path='/list' element={<List/>}/>
  <Route path='/orders' element={<Order/>}/>
</Routes>
      </div>
    </div>
  )
}

export default App