import { Route, Routes } from 'react-router-dom'
// import './App.css'
import Navbar from './components/Navbar'
import ProductList from './components/ProductList'
import OrderHistory from './components/OrderHistory'
import Cart from './components/Cart'
import Footer from './components/Footer'
import {ToastContainer} from "react-toastify"

function App() {

  return (
    <div className='bg-gray-900 min-h-screen flex flex-col'> 
      <Navbar />
      
     
      <div className='grow'>
        <Routes>
          <Route path='/' element={<ProductList />} />
          <Route path='/order-history' element={<OrderHistory />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </div>

      <Footer />
      <ToastContainer autoClose={1000} />
    </div>
  )
}

export default App
