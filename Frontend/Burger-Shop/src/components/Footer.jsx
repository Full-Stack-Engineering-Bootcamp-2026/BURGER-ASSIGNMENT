import React from 'react'

function Footer() {
  return (
   <div className='bg-[#111] text-gray-400 mt-12 px-6 py-10 '>

    <div className='grid grid-cols-3 gap-6'>
      <div>
        <h2 className='text-white font-bold mb-2'>Big Brain Burger</h2>
        <p>
          Serving delicous meal with the best combos at lowest prices.
        </p>
      </div>

      <div>
        <h2 className='text-white font-bold mb-2 '>Categories</h2>
        <p>Meals</p>
        <p>Burger</p>
        <p>Drink</p>
        <p>Sides</p>

      </div>

      <div>
        <h2 className='text-white font-bold mb-2'>Contact</h2>
        <p>Email: indra@gmail.com</p>
        <p>Phone: +91 8767390918</p>
      </div>

    </div>
    <div className='text-center mt-8 text-sm border-t border-gray-700 pt-4 '>
      © 2026 Big Brain Burger. All rights reserved.

    </div>

   </div>
  )
}

export default Footer