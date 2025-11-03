import React from 'react'

const Query = () => {
  return (
    <div className='max-w-7xl mx-auto mt-24 p-6 bg-gray-200 rounded-xl shadow-2xl'>
      <h2 className='text-2xl font-bold text-purple-500
      mb-4 text-center'>Query form📃</h2>
      <form>
<label className='block text-gray-700 font-medium mb-1' htmlFor="">Your Name</label>
<input type="text" name="" id=""
placeholder='Enter Your Name'
className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none 
focus:ring-2 focus:ring-purple-500 ' />
<label  className='block text-gray-700 font-medium mb-1'  htmlFor="">Your Email</label>
<input type="email" name="" id="" 
placeholder='Enter Your Email' 
className='w-full px-4 py-2 border border-gray-300 rounded focus:outline-none 
focus:ring-2 focus:ring-purple-500 '/>
<label  className='block text-gray-700 font-medium mb-1'  htmlFor="">Your Query</label>
<textarea name="" id=" "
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