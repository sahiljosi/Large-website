import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Query from './pages/Query'
import Login from './components/Login'
import Reg from './components/Reg'
import Cart from './pages/Cart'
import AdminDasboard from './admin/AdminDasboard'
import AdminProducts from './admin/AdminProducts'
import AddProducts from './admin/AddProducts'
import EditProducts from './admin/EditProducts'
import AdminQuery from './admin/AdminQuery'
import QueryReply from './admin/QueryReply'





const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>

          <Route path='/' element={<HomePage />} />

          <Route path='query' element={<Query />} />
          <Route path='/login' element={<Login />} />
          <Route path='/reg' element={<Reg />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/admin/dasboard' element={<AdminDasboard />} />
          <Route path='/admin/adminproducts' element={<AdminProducts />} />
          <Route path='/admin/add-products' element={<AddProducts />} />
          <Route path='/admin/edit-products/:id' element={<EditProducts />} />
          <Route path='/admin/adminquery' element={<AdminQuery />} />
          <Route path ='/admin/queryreply/:id' element={<QueryReply/>}/>



        </Routes>
        <Footer />

      </BrowserRouter>
    </div>
  )
}

export default App