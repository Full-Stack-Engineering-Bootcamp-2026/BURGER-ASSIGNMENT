import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, decrementQty, incrementQty, removeFromCart } from '../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Cart() {

    const dispatch = useDispatch();
    const navigate = useNavigate()

    const handleSubmitClick = ()=>{
        navigate('/')
        toast.success("Payment Done !")
    }

    const cartItems = useSelector((state)=> state.cart.items);

    const[name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [bill,setBill] = useState(null)


    const total = cartItems.reduce(
        (acc,item) => acc+item.price * item.qty,0
    );

    const handleCheckout = async()=>{
        if(!name || !email){
            alert("Name and email required!!!!!")
            return
        }

        const res = await axios.post('http://localhost:3000/api/order/checkout',{ 
            name,
            email,
            cart:cartItems
        })
        console.log(res.data.data);
        
        setBill(res.data.data)
        dispatch(clearCart())
    }


    // const handleClickdecrement = (item)=>{
    //     dispatch(updateQty({
    //         productId:item.productId,
    //         qty: item.qty-1,
    //     }))
    // }
    //  const handleClickIncrement = (item)=>{
    //     dispatch(updateQty({
    //         productId:item.productId,
    //         qty: item.qty+1,
    //     }))
    // }

   





  return (
    <div className='p-6 text-white w-3xl' >

        <h1 className='text-2xl font-bold mb-4'>Your Cart</h1>

        {
            cartItems.length ==0 && !bill && (
                <p className='text-gray-400'> Cart is Empty</p>
            )
        }

        {
            cartItems.map((item)=>(
                <div key={item.productId} className='flex justify-between items-center bg-[#1c1c1c] p-3 rounded mb-3'>
                    <div>
                        <p>{item.name}</p>
                        <p className='text-sm text-gray-400'>₹{item.price} × {item.qty}</p>
                    </div>

                    <div className='flex items-center gap-2'>

                        <button className='px-2 bg-gray-700' onClick={ ()=>  dispatch(decrementQty(item.productId))}>
                            -
                        </button>

                        <span>{item.qty}</span>

                        <button className='px-2 bg-gray-700' onClick={ ()=>dispatch(incrementQty(item.productId))}>
                            +
                        </button>

                        <button className='ml-3 text-red-400' onClick={
                            ()=>dispatch(removeFromCart(item.productId))

                        }>
                            Remove
                        </button>

                    </div>









                </div>
            ))
        }

        {
            cartItems.length >0 && (
                <div className='mt-4'>
                    <p className='text-lg font-bold '>Total : ₹{total}</p>

                    <div className='mt-4 flex flex-col items-center  gap-2'>

                                <h2 className='ext-lg font-bold text-yellow-500  '>Enter Details : </h2>

                            <div>

                                <label htmlFor="" className='mr-4'>Name : </label>
                            
                            <input  type='text' 
                            className='p-2 bg-[#2a2a2a] rounded w-64 ' placeholder='Enter name' value={name}
                            onChange={(e)=>setName(e.target.value)}
                            />
                            </div>
                       

                        

                         <div>
                               <label htmlFor="" className='mr-5'>Email : </label>
                            <input type='email' 
                            className='p-2 bg-[#2a2a2a] rounded  w-64' placeholder='Enter email' value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                         </div>

                        <button className='mt-2 bg-yellow-500 text-black py-2 rounded w-40 hover:bg-yellow-600 ' onClick={handleCheckout}>Checkout</button>

                    </div>

                </div>
            )
        }

        {
            bill && (
                <div className='mt-6 bg-[#1c1c1c] p-4 w-xl rounded'   >

                    <h1 className='text-2xl text-yellow-500 font-bold '>Your Bill</h1>

                    <span className=''>Name : {bill.name}</span>

                    <h2 className='text-lg font-semibold mb-2'>
                        Order summary
                    </h2>

                    <p className='text-gray-400'>
                        Actual Bill: ₹ {bill.actualTotal}
                    </p>
                     <p className='text-gray-400 font-bold'>
                        Optimized Bill: ₹ {bill.optimizedTotal}
                    </p>

                     <p className='text-gray-400 font-bold'>
                        Discount: ₹ {bill.actualTotal- bill.optimizedTotal}
                    </p>


                    <div className='flex gap-24'>

                        <div className='mt-3'>
                        <h3 className='font-semibold'>Your Items : </h3>

                        {
                            bill.appliedCombos?.length >0 ? (
                                bill.items.map((c,i)=>(
                                    <p key={i} className='text-sm text-gray-300' >
                                        {c.name} × {c.qty}
                                    </p>
                                ))
                            ) :
                            (
                                <p className='text-sm text-gray-500'> No Items </p>
                            )
                        }

                    </div>


                        <div className='mt-3'>
                        <h3 className='font-semibold'>Applied Combos: </h3>

                        {
                            bill.appliedCombos?.length >0 ? (
                                bill.appliedCombos.map((c,i)=>(
                                    <p key={i} className='text-sm text-gray-300' >
                                        {c.name} × {c.count}
                                    </p>
                                ))
                            ) :
                            (
                                <p className='text-sm text-gray-500'> No Combos applied</p>
                            )
                        }

                    </div>

                      
                    </div>

                    <button onClick={handleSubmitClick}
        className='mt-4 w-20 flex items-center justify-center gap-2 border border-yellow-500 py-1 cursor-pointer rounded bg-yellow-500 font-bold hover:scale-105 hover:text-white transition'
        
      >Pay Here!</button>

                    

                </div>
                
            )
            

        }


    </div>
  )
}

export default Cart