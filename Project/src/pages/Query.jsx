import React, { useState } from 'react'
import { toast } from 'react-hot-toast'

const Query = () => {

  const [query, setQuery] = useState({
    userName: "",
    userEmail: "",
    userQuery: "",
  })

  async function handleForm(e) {
    try {
      e.preventDefault()
      //    console.log(query) 
      const response = await fetch("/api/userquery", {    //userquery url create  start backend
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(query)   //data send which query query

      })
      console.log(response)
      const result = await response.json()  //after work 
      //    console.log(result)
      if (response.ok) {
        toast.success(result.message)   //message from come result


        setQuery({    //when submit data then feresh form
          userName: "",
          userEmail: "",
          userQuery: "",
        })
      } else {
        toast.error(result.message)
      }

    } catch (error) {
      toast.error(error)

    }

  }
  function handleChange(e) {
    setQuery({ ...query, [e.target.name]: e.target.value })
  }

  return (
    <div className='max-w-7xl mx-auto mt-24 p-6 bg-gray-200 rounded-xl shadow-2xl'>
      <h2 className='text-2xl font-bold text-purple-500
      mb-4 text-center'>Query form📃</h2>
      <form onSubmit={handleForm} >
        <label className='block text-gray-700 font-medium mb-1' htmlFor="">Your Name</label>
        <input type="text"
          name="userName"
          value={query.userName}
          onChange={handleChange}
          id=""
          placeholder='Enter Your Name'
          className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none 
focus:ring-2 focus:ring-purple-500 ' />
        <label className='block text-gray-700 font-medium mb-1' htmlFor="">Your Email</label>
        <input type="email"
          name="userEmail"
          value={query.userEmail}
          onChange={handleChange}
          id=""
          placeholder='Enter Your Email'
          className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none 
focus:ring-2 focus:ring-purple-500 '/>
        <label className='block text-gray-700 font-medium mb-1' htmlFor="">Your Query</label>
        <textarea name="userQuery"
          value={query.userQuery}
          onChange={handleChange}
          id=" "
          placeholder='Enter Your Query'
          className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none 
focus:ring-2 focus:ring-purple-500 '></textarea>
        <button className='w-full bg-purple-500  hover:bg-purple-800
text-white rounded mt-3 py-3'>Submit Query</button>


      </form>

    </div>
  )
}

export default Query