import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import burger from '../assets/burger.png'
// import {GitHamburger} from 'react-icons/gi'
import { FaShoppingCart } from 'react-icons/fa'

function Navbar() {
  const navigate = useNavigate()
  const handleClickHome = ()=>{
    navigate('/')
  }
  return (
    <div className='bg-black text-white px-6  py-4   flex justify-between  cursor-pointer items-center shadow-md'>
      
      <div className='flex items-center gap-2 text-xl font-bold ' onClick={handleClickHome}>
          <img src={burger} alt="Company Logo" className='mr-2' width="30" height="30" />
      <h1>Big Brain Burger</h1>
      </div>
      
      <div className='flex gap-6 text-sm'>
        <Link to="/" className='hover:text-yellow-400'>
          Home
        </Link>
        
        <Link to="/order-history" className='hover:text-yellow-400'>
          Order History
        </Link>

        <Link to="/cart" className=' flex gap-1 hover:text-yellow-400'>
          
          Cart
          <FaShoppingCart className='mt-1'></FaShoppingCart>
        </Link>
      </div>
        
    </div>
  )
}

export default Navbar