import React, { useEffect, useState } from 'react'
import { IoIosCloseCircle } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus } from "react-icons/fa";
import { MdDeleteSweep } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { cartTotal, DecrementQuantity, deleteCartItem, fetchCart, IncrementQuantity,saveCart} from '../features/Cart/CartSlice';
 
import toast from 'react-hot-toast';

const Cart = () => {

  const navigate = useNavigate()  //usenavigate contain callback function


  // useSelector((state)=>console.log(state.Cart.cart))
  const cartData = useSelector((state) => state.Cart.cart)
  const cartAllTotal = useSelector((state) => state.Cart)
  const dispatch = useDispatch()

       const [checkingAuth,setCheckingAuth] = useState(true)



  useEffect(() => {
    let userId = localStorage.getItem("user")
    let token = localStorage.getItem("token")

    if(token && userId && cartData.length>0){
        dispatch(saveCart({
          userId:userId,
      cartItems:cartData,
      totalPrice:cartAllTotal.TotalPrice,
      totalQuantity:cartAllTotal.TotalQuantity

    }))

    }
    dispatch(cartTotal())
  }, [cartData, dispatch])

   useEffect(()=>{
    // dispatch(saveCart({
    //   cartItems:cartData,
    //   totalPrice:cartAllTotal.TotalPrice,
    //   totalQuantity:cartAllTotal.TotalQuantity

    // }))
   },[cartData,cartAllTotal,dispatch])


   useEffect(()=>{
    let token = localStorage.getItem("token")
    let userId = localStorage.getItem("user")
    if(!token){
      toast.error("Please login to access your cart")
      navigate("/login")
      return;

    }
    if(userId){
      dispatch(fetchCart(userId))  //fetchcart use asyncthunk
      setCheckingAuth(false)
    }else{
      setCheckingAuth(false)

    }
   },[dispatch,navigate]) 

   function handlepayment(){
    const amount = cartAllTotal.TotalPrice
    const currency = "INR"
    const receipt = "receipt#1"
    fetch("/api/create-order",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        amount:amount,
        currency:currency,
        receipt:receipt 
      })


    }).then((res)=>{
      return res.json()

    }).then((order)=>{
      const options = {    //razorpay payment option dailogbox open inside info
        key:"rzp_test_RpP67K2eQuwdUe" ,
        amount:order.amount,
        currency:order.currency,
        name:"shopBag",
        description:"Testing Mode",
        order_id:order.id,
        handler:function(response){   //only payment login user without login not payment
          let token = localStorage.getItem("token")  //token nikalna
          let userId = localStorage.getItem("user")

          fetch('/api/verify',{
            method:"POST",
            headers:{
              "Content-Type":"application/json",
              Authorization:`Bearer ${token}`   //token use karega
            },
            body:JSON.stringify({
              razorpay_order_id:response.razorpay_order_id,  
              razorpay_payment_id:response.razorpay_payment_id,
              razorpay_signature:response.razorpay.signature,
              amount,  //backend send amount
              userId  //backend send userId
            })
          }).then((res)=>{
            return res.json()
          }).then((result)=>{
            if(result.success){
              toast.success(result.message)

            }else{
              toast.error(result.message)
            }

          }) //this use token and user


        },
        prefill:{   //user detail auto fill
          name:"sahil",
          email:"sahilgautam3578@gmail.com",
          contact:"9876543210"

           
        }                
      }
     const paymentObject = window.Razorpay(options)   // window->use  script tag    //razorpay open method call
      paymentObject.open()  //complate open than file go index.html  script tag find razorpay

    })
   }

   if(checkingAuth){
    return(
         <div className='fixed inset-0 flex justify-center items-center bg-black bg-opacity-40'>
            
            <div className='bg-white p-6  rounded-lg shadow-lg '>
              Loading Card......
            </div>
         </div>
    )
   }




  return (
    <div className='fixed inset-0 bg-black bg-opacity-45 backdrop-blur-sm flex justify-center
    items-center z-50'>
      <div className='bg-white w-full max-w-xl p-6
  rounded-xl relative overflow-y-auto max-h-[90vh]'>            {/* max-h-[90vh] show scroll baar and hight work */}
        <button
          onClick={() => { navigate("/") }}


          className='absolute top-3 right-3 text-gray-700 hover:text-red-600 text-xl'>

          <IoIosCloseCircle />
        </button>
        <h2 className='text-2xl font-bold text-purple-600
   text-center mb-4'>Your Cart 🛍</h2>

        {

          cartData.map((value, index) => (    //multiple time print map use {[]} .map(()=>()) syntax
            <ul key={index} className='divide-y divide-gray-300'>
              <li className='flex items-center gap-5 py-4'>


                <img src={`/uploads/${value.productImage}`}

                  alt="" className='w-12 h-12 object-cover rounded border' />
                <div className='flex-1'>
                  <h3 className=' font-semibold
      text-gray-800'> {value.productName}</h3>

                </div>
                <p className='text-sm font-semibold text-green-700'>₹
                  {value.productPrice}</p>
                <div className=' flex items-center gap-2'>
                  <button
                    className=' px-1 py-2 bg-purple-300
      rounded hover:bg-purple-500'
                    onClick={() => { dispatch(DecrementQuantity(value)) }}
                  >
                    <FaMinus />
                  </button>
                  <span className='px-2'>{value.quantity}</span>
                  <button
                    className=' px-2 py-2 bg-purple-300
      rounded hover:bg-purple-500'
                    onClick={() => { dispatch(IncrementQuantity(value)) }}
                  >
                    <FaPlus />
                  </button>
                </div>

                <MdDeleteSweep onClick={() => { dispatch(deleteCartItem(value)) }} className='text-gray-700 hover:text-red-700 text-2xl hover:cursor-pointer'
                />
              </li>


            </ul>

          ))

        }

        <div className='mt-5 text-right'>
          <p className='text-lg font-semibold'>Total Products Quantity:-
            <span className='text-gray-500'> ₹{cartAllTotal.TotalQuantity}</span>
          </p>



          <p className='text-lg font-semibold'>Total Price:-
            <span className='text-green-500'> ₹{cartAllTotal.TotalPrice}</span>
          </p>

          <button 
          onClick={handlepayment}   
          
          className='mt-4 bg-purple-600 text-white px-6 py-2
        rounded hover:bg-purple-800'>Checkout</button>
        </div>
      </div>

    </div>
  )
}

export default Cart