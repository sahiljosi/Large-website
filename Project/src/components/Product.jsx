// import React from 'react'

// const Product = () => {
//     return (
//         <div className='max-w-7xm mx-auto py-10 px-6'>
//             <h2>Products📃</h2>
//             <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
//         grid-4'>

//                 {
//                     [1, 2, 3, 4, 5, 6, 7, 8].map(() => {     //array use because multiple products came map return value

                  
//                        <div className='bg-gray-100 shadow-sm rounded-lg p-4
//             hover:shadow-xl transition'>
//                     <img src="" alt="" />
//                     <h3>Coffee</h3>
//                     <p>Lorem ipsum dolor sit amet consectetur
//                         adipisicing elit. Provident, est.</p>
//                     <p>$56</p>
//                     <button>Add to card</button>

//                 </div>


//                  })

//          }



              
                

                

//             </div>

//         </div>
//     )
// }

// export default Product
import React, { useEffect, useState } from 'react'
import Category from '../pages/Category'
import {toast} from "react-hot-toast"

const Product = () => {

const  [product ,setProduct] = useState([])

 async function productData(){   //admin data send to backned to frontend

  try {
     const response = await fetch("/api/userproducts")
const record =  await response.json()
  //console.log(record)
   setProduct(record.data)

    
  } catch (error) {
    toast.error(error)
    
    
  }
  
  }
  useEffect(()=>{
    productData()

  },[])
  return (
    <div className='max-w-7xl mx-auto py-10 px-6'>
        <Category/>
      <h2 className='text-2xl font-semibold text-gray-700 mb-6'>Products📃</h2>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>


        {
          product.map((item,index) => (    
            <div key={index} className='bg-gray-100 shadow-sm rounded-lg p-4 hover:shadow-xl transition'>
                 <img src={`/uploads/${item.productImage}`}
                 alt="" className='w-full h-32 object-contain rounded' 
                 />
              <h3 className='mt-2 font-medium text-gray-700'>{item.productName}</h3>
              <p className='mt- font-normal text-gray-500'>{item.productCategory}</p>
              <p className='text-green-600 font-bold'> ₹ {item.productPrice}</p>
              <button className='w-full bg-purple-500 text-white
              mt-2 py-1 rounded hover:bg-purple-800'>Add To Cart</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Product
