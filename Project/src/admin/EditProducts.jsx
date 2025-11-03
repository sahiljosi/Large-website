import React, { useEffect, useState } from 'react'
import Slidebar from './Slidebar'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const EditProducts = () => {
  const { id } = useParams()    //ID GET     id throw update
  // console.log(id)
  const navigate = useNavigate()

  const [edit, setEdit] = useState({})

  async function editValueData() {
    try {
      const response = await fetch(`/api/editValuedata/${id}`)   //api prefix and url create any name editValuedata
      const result = await response.json()
      // console.log(result)
      if (response.ok) {
        setEdit(result.data)

      } else {
        toast.error(result.message)
      }

    } catch (error) {
      toast.error(error)

    }



  }


 // editValueData()
 useEffect(()=>{
  editValueData()

 },[])   //[] DEPENDENCIES  use effect rerander components then use useeffect

  function handleChange(e) {
    setEdit({ ...edit,[e.target.name]: e.target.value })
  }
  async  function handleForm(e){
    e.preventDefault()
    //console.log(edit)


    try {
      const formData ={
      Pname:edit.productName,
      Pprice:edit.productPrice,
      Cat:edit.productCategory,
      Pstatus:edit.productStatus
    }

const response = await fetch(`/api/productupdate/${id}`,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
     // body:JSON.stringify(edit)
     body:JSON.stringify(formData)
    })
  const record = await response.json()
 // console.log(record)
 if(response.ok){
  toast.success(record.message)
  navigate("/admin/AdminProducts")
 }else{
  toast.error(record.message)
 }

      
    } catch (error) {
      toast.error(error)
    }

       }
  return (
    <div className='flex mt-16'>
      <Slidebar />
      <div className='flex-1 p-10 min-h-screen'>
        <h1 className='text-3xl font-bold mb-6 text-gray-700'>Update Products 🛍 </h1>
        <button className='bg-gray-200 px-4 py-2 rounded hover:bg-gray-300' onClick={() => { navigate("/admin/AdminProducts") }}>Back</button>
        <form action=""
        onSubmit={handleForm}
          className='bg-white shadow-md rounded-xl p-6 max-w-3xl
             max-auto space-y-6'>
          <label className='block text-gray-700 font-medium mb-1' htmlFor="">Products Name</label>
          <input
          name="productName"
            value={edit.productName}
            onChange={handleChange}
            type="text"   id="" className='w-full px-4 py-2 border border-gray-300
                rounded focus:outline-none focus:ring-2 focus:ring-green-600'/>
          <label htmlFor="" className='block text-gray-700 font-medium mb-1' >Price ₹</label>
          <input
            value={edit.productPrice}
            onChange={handleChange}
            type="number" name="productPrice" id=""
            className='w-full px-4 py-2 border border-gray-300
                rounded focus:outline-none focus:ring-2 focus:ring-green-600'
          />
          <label htmlFor="" className='block text-gray-700 font-medium mb-1'>Category</label>
          <select
            value={edit.productCategory}
            onChange={handleChange}
            name="productCategory" id="" className='w-full px-4 py-2 border border-gray-300
                rounded focus:outline-none focus:ring-2 focus:ring-green-600'>
            <option value="">---Select</option>
            <option value="cafe">Cafe</option>
            <option value="home">Home</option>
            <option value="toys">Toys</option>
            <option value="fresh">Fresh</option>
            <option value="electronics">Electronics</option>
            <option value="mobil">Mobil</option>
            <option value="beauty">Beauty</option>

          </select>
          <label htmlFor="" className='block text-gray-700 font-medium mb-1'>Status</label>
          <select 
          value={edit.productStatus}
          name="productStatus" id=""
            onChange={handleChange}
            className='w-full px-4 py-2 border border-gray-300
                rounded focus:outline-none focus:ring-2 focus:ring-green-600'>
            <option value="">---Select</option>
            <option value="In-Stock">In-Stock</option>
            <option value="Out-Of-Stock">Out-of -Stock</option>
          </select>

          <div className='text-right'>

            <button className='bg-red-600 text-white px-6 py-2 
                rounded hover:bg-red-700'>Save Changes</button>

          </div>


        </form>


      </div>
    </div>
  )
}

export default EditProducts