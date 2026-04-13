import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

const initialState ={
  items : []
}

export const cartSlice = createSlice({
  name: 'counter',
  initialState,

  reducers: {
    addToCart: (state,action) => {
        const item = action.payload;
        const exist = state.items.find(
          (i) => i.productId == item.productId
        )

        if(exist){
          if(exist.qty==9){
            toast.error("OOps! You can't add maximum 9")
            return ;
          }
          exist.qty += item.qty;
        }
        else{
          state.items.push(item);

        }
        
    },
    // updateQty: (state,action) => {
    //   console.log("hello");
      
    //  const productId = action.payload;
    //  const qty = action.payload;

    //  const item = state.items.find(
    //   (item)=> item.productId == productId
    //  )
    //  if(item){
    //   if(qty<=0){
    //     state.items = state.items.filter(
    //       i=>i.productId != productId
    //     )
    //   }
    //   else{
    //     item.qty=qty;
    //   }
    //  }
    //  console.log();
     
    // },
    incrementQty:(state,action)=>{
      const productId = action.payload;
      const item = state.items.find(
      (item)=> item.productId == productId
     )

     if(item){
      if(item.qty<9){
        item.qty+=1
      }
     }
    },
    decrementQty:(state,action)=>{
      const productId = action.payload;
      const index = state.items.findIndex(
      (item)=> item.productId == productId
     );

    if(index!=-1){
      if(state.items[index].qty>1){
        state.items[index].qty -=1;
      }
      else{
        state.items.splice(index,1);
      }
    }
    },
    removeFromCart :(state,action)=>{
      state.items = state.items.filter(
        (i) => i.productId != action.payload
      )
    },
    clearCart: (state, action) => {
      state.items =[]
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToCart, removeFromCart,clearCart ,incrementQty,decrementQty } = cartSlice.actions

export default cartSlice.reducer