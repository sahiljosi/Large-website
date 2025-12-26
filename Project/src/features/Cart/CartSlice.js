// 
//     // ➤ Add Item
//     addToCart: (state, action) => {
//       const index = state.cart.findIndex(item => item._id === action.payload._id)

//       if (index !== -1) {
//         state.cart[index].quantity += 1
//       } else {
//         state.cart.push({ ...action.payload, quantity: 1 })
//       }
//     },

//     // ➤ Delete Item
//     deleteCartItem: (state, action) => {
//       state.cart = state.cart.filter(item => item._id !== action.payload._id)
//     },

//     // ➤ Increment Quantity
//     IncrementQuantity: (state, action) => {
//       state.cart = state.cart.map(item => {
//         if (item._id === action.payload._id) {
//           return { ...item, quantity: item.quantity + 1 }
//         }
//         return item
//       })
//     },

//     // ➤ Decrement Quantity
//     DecrementQuantity: (state, action) => {
//       state.cart = state.cart.map(item => {
//         if (item._id === action.payload._id) {
//           return {
//             ...item,
//             quantity: item.quantity > 1 ? item.quantity - 1 : 1
//           }
//         }
//         return item
//       })
//     },

//     // ➤ Calculate Total
//     cartTotal: (state) => {
//       const { totalPrice, totalQuantity } = state.cart.reduce(
//         (acc, item) => {
//           const itemTotal = parseFloat(item.price) * item.quantity
//           acc.totalPrice += itemTotal
//           acc.totalQuantity += item.quantity
//           return acc
//         },
//         { totalPrice: 0, totalQuantity: 0 }
//       )

//       state.TotalPrice = totalPrice
//       state.TotalQuantity = totalQuantity
//     }

//   }
// })

// export const {
//   addToCart,
//   deleteCartItem,
//   IncrementQuantity,
//   DecrementQuantity,
//   cartTotal
// } = cartSlice.actions

// export default cartSlice.reducer
















// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   cart: [],
//   TotalPrice: 0,
//   TotalQuantity: 0,
// };

// export const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     // ADD TO CART
//     addToCart: (state, action) => {
//       const index = state.cart.findIndex(
//         (item) => item._id === action.payload._id
//       );

//       if (index !== -1) {
//         state.cart[index].quantity += 1;
//       } else {
//         state.cart.push({ ...action.payload, quantity: 1 });
//       }
//     },

//     // DELETE ITEM
//     deleteCartItem: (state, action) => {
//       state.cart = state.cart.filter(
//         (item) => item._id !== action.payload._id
//       );
//     },

//     // INCREMENT
//     IncrementQuantity: (state, action) => {
//       state.cart = state.cart.map((item) => {
//         if (item._id === action.payload._id) {
//           return { ...item, quantity: item.quantity + 1 };
//         }
//         return item;
//       });
//     },

//     // DECREMENT
//     DecrementQuantity: (state, action) => {
//       state.cart = state.cart.map((item) => {
//         if (item._id === action.payload._id) {
//           return {
//             ...item,
//             quantity: item.quantity > 1 ? item.quantity - 1 : 1,
//           };
//         }
//         return item;
//       });
//     },



//     cartTotal: (state) => {
//   const { productPrice, totalQuantity } = state.cart.reduce(
//     (cartTotal, cartItems) => {
//       const { price, quantity } = cartItems;
//       const itemTotal = parseFloat(productPrice) * quantity;
//       cartTotal.totalPrice += itemTotal;
//       cartTotal.totalQuantity += quantity;
//       return cartTotal;
//     },
//     {
//       totalPrice: 0,
//       totalQuantity: 0
//     }
//   );

//   state.TotalPrice = totalPrice;
//   state.TotalQuantity = totalQuantity;
// }
// export const {
//   addToCart,
//   deleteCartItem,
//   IncrementQuantity,
//   DecrementQuantity,
//   cartTotal,
// } = cartSlice.actions;

// export default cartSlice.reducer;




 //createasyncthunk use slicethrow  data send backend

import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit"; 

  export const saveCart = createAsyncThunk("cart/save",async(cartData)=>{   //key then function
    
    const token = localStorage.getItem("token")  //local storage me save token get use

    const response = await  fetch("/api/cart/save",{
    method:"POST",
    headers:{"Content-Type":"application/json",
      Authorization:`Bearer ${token}` // send to frontend
    },
    body:JSON.stringify(cartData),                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
  })
  return  await response.json()
    //  const data =  await response.json()
    //   console.log(data)


}) 


   export const fetchCart = createAsyncThunk("cart/fetch",async(userId)=>{
  let token = localStorage.getItem("token")
  const response =  await fetch(`/api/cart/${userId}`,{
    method:"GET",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    }
  })

  return await response.json()
})


const initialState = {
  cart: [], 
  TotalPrice: 0,
  TotalQuantity: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ADD TO CART
    addToCart: (state, action) => {
      const index = state.cart.findIndex(
        (item) => item._id === action.payload._id
      );

      if (index !== -1) {
        state.cart[index].quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },

    // DELETE ITEM
    deleteCartItem: (state, action) => {
      state.cart = state.cart.filter(
        (item) => item._id !== action.payload._id
      );
    },

    // INCREMENT
    IncrementQuantity: (state, action) => {
      state.cart = state.cart.map((item) => {
        if (item._id === action.payload._id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
    },

    // DECREMENT
    DecrementQuantity: (state, action) => {
      state.cart = state.cart.map((item) => {
        if (item._id === action.payload._id) {
          return {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          };
        }
        return item;
      });
    },

    // CART TOTAL
    cartTotal: (state) => {
      const { totalPrice, totalQuantity } = state.cart.reduce(
        (cartTotal, cartItems) => {
          const { productPrice, quantity } = cartItems;
          const itemTotal = parseFloat(productPrice) * quantity;

          cartTotal.totalPrice += itemTotal;
          cartTotal.totalQuantity += quantity;

          return cartTotal;
        },
        {
          totalPrice: 0,
          totalQuantity: 0,
        }
      );

      state.TotalPrice = totalPrice;
      state.TotalQuantity = totalQuantity;
    },
  },
  extraReducers:(builder)=>{
    builder.addCase(saveCart.fulfilled,(state,actions)=>{
     console.log("Cart Save:-",actions.payload)
    }) // FULFILL hone par response 
    builder.addCase(fetchCart.fulfilled,(state,actions)=>{
      console.log("FetchedData:-",actions.payload)
      state.cart = actions.payload.cartItems || [];
      state.TotalPrice = actions.payload.totalPrice || 0;
      state.TotalQuantity = actions.payload.totalQuantity || 0;

    })
    
  } // use redux response  inside argument builder
});

export const {
  addToCart,
  deleteCartItem,
  IncrementQuantity,
  DecrementQuantity,
  cartTotal,
} = cartSlice.actions;

export default cartSlice.reducer;
