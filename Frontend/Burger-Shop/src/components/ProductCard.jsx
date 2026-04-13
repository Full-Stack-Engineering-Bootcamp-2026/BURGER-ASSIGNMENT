import React from 'react'
import { FaCartPlus } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'
import { toast } from 'react-toastify'

function ProductCard({ item, onComboClick }) {
  const dispatch = useDispatch()
  const isCombo = item.type === "COMBO"

  const handleAddCart = () => {
    if (isCombo) {
      onComboClick(item)
      toast.success(item.name + " Combo added in cart!")
      return
    } else {
      dispatch(addToCart({
        productId: item.id,
        name: item.name,
        price: item.price,
        qty: 1
      }))

      toast.success(item.name + " added in Cart!")
      
    }
  }

  return (
    <div className='bg-[#1a1a1a] text-white p-4 rounded-xl shadow-lg hover:bg-[#3b2f2f] transition duration-300 hover:scale-105 relative'>
     
      <div className='absolute top-3 right-3'>
        {
          item.type === "VEG" ?
            <div className="flex items-center justify-center w-5 h-5 border-2 border-green-600 rounded-sm">
              <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>
            </div>
            :
            item.type==="NONVEG" ?
            <div className="flex items-center justify-center w-5 h-5 border-2 border-red-600 rounded-sm">
              <div className="w-2.5 h-2.5 bg-red-600 rounded-full"></div>
            </div> 
            :
            <div className="flex items-center justify-center w-5 h-3 text-xs pt-5 pr-2 font-bold text-orange-600 rounded-sm">
              Combo
            </div>
        }
      </div>

      <div className='flex flex-row pr-6'>
        <h2 className='text-lg font-semibold'>{item.name}</h2>
      </div>

      <p className='text-sm text-gray-400 mt-1'>{item.category}</p>

       {item.itemNames?.length > 0 && (
        <p className='text-xs text-gray-400 font-bold mt-2'>
          {item.itemNames.join(" + ")}
        </p>
      )}


      <p className='mt-3 text-xl font-bold text-yellow-400'>₹{item.price}</p>

      <button
        className='mt-4 w-full flex items-center justify-center gap-2 border border-yellow-500 py-1 cursor-pointer rounded hover:bg-yellow-500 hover:text-black transition'
        onClick={handleAddCart}
      >
        <FaCartPlus /> {isCombo ? "Add Combo" : "Add to Cart"}
      </button>
    </div>
  )
}

export default ProductCard

//   <div className='bg-[#1a1a1a] text-white p-4 rounded-xl shadow-lg hover:bg-[#3b2f2f] transition duration-300 cursor-pointer  hover:scale-105'>
//         <h2 className='text-lg font-semibold'>{item.name}</h2>
//         <p className='text-sm text-gray-400 mt-1'> {item.category} * {item.type} </p>
//         <p className='mt-3 text-xl font-bold text-yellow-400'>₹{item.price}</p>
//         <button className='mt-4 w-full flex items-center justify-center gap-2 border border-yellow-500 py-1 rounded hover:bg-yellow-500 hover:text-black transition
//         '  onClick={handleAddCart} >
//           <FaCartPlus/>  Add to Cart
//         </button>
//     </div>










//  <div className='bg-[#1c1c1c1c] text-white rounded-lg p-4  overflow-hidden shadow-md hover:shadow-xl hover:bg-[#2a2a2a] transition duration-300'>
//             {/* <img src="" alt="" /> */}
//         <div className='flex justify-between items-start' >
//             <div>
//                 <div className={ `w-4 h-4 border fle items-center justify-center mb-2 ${ item.type =='VEG' ?"border-green-500 ": 'border-red-500' }`}>
//                     <div className={`w-2 h-2 rounded-full ${item.type == "VEG" ? "bg-green-500" : "bg-red-500"}`}>

//                     </div>
//                 </div>
//                 <h2 className='text-md font-semibold leading-tight'>{item.name}</h2>
//                 <p className='text-xs text-gray-400 mt-1 '>{item.category}</p>

//             </div>

//             <p className='text-lg font-bold text-yellow-400'>₹{item.price}</p>
//         </div>

//         <button className='mt-4 w-full flex items-center justify-center gap-2  bg-[#2b2b2b] text-sm py-1.5 rounded  hover:bg-yellow-500 hover:text-black transition
//         '  onClick={handleAddCart} >
//           <FaCartPlus/>  Add to Cart
//         </button>

//     </div>