import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { FaTimesCircle } from "react-icons/fa";

const SearchData = ({ onclose }) => {   //props data come key  then button onclick values assign

    const [search, setSearch] = useState("")
    //console.log(search)
    const [searchResult, setSearchResult] = useState([])
    //Debounce

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            // console.log(search)
            if (search.trim()) {
                fetch(`/api/search?q=${search}`).then((res) => {  //?q ->query send
                    return res.json()
                }).then((result) => {
                    console.log(result)
                    setSearchResult(result.data)
                }).catch((error) => {
                    toast.error(error)

                })
            }
        }, 300)
        return () => clearTimeout(delayDebounce)   //cleartime work when data come backend then use clear
    }, [search])

    return (
        <div className='fixed inset-0 bg-white z-[999] py-4 overflow-y-auto'>
            <div className='flex justify-between items-center mb-4'>
                <input type="text" name="" id=""
                    placeholder='Search here....'
                    autoFocus
                    value={search}
                    onChange={(e) => { setSearch(e.target.value) }}
                    //direct focus  
                    className=' flex-1 px-4 py-2 rounded-full  focus:outline-none focus:ring-2 
        focus:ring-red-600'
                />
                <button
                    className='ml-3 text-gray-700 hover:text-purple-600 text-xl '
                    onClick={() => { onclose(false) }}  // close for use false 
                >
                    <FaTimesCircle />
                </button>

            </div>
               {/* result search data come    */}
            <div className='mt-4 space-y-4'>
                {
                    
                    searchResult.length>0?  //then go paragraph

                    searchResult.map((item,index)=>(
                         <div className='flex justify-between items-center shadow-sm rounded-lg
                 border p-3' key={index}>
                    
                    
                    <div>
                        <img src={`/uploads/${item.productImage}`} 
                      className='w-full h-32 object-contain rounded'  alt="" />

                      <h2 className='font-semibold'>{item.productName}Name</h2>
                    <p className='text-sm text-gray-500'>{item.productCategory}Cat</p>
                    
                    </div>
                     <p  className='font-semibold  text-lg text-green-600'>₹{item.productPrice}</p>
                     
                </div>


                    )):<p className='text-center text-red-600 text-lg'>No Results found...</p>
                }
                
            </div>

        </div>
    )
}

export default SearchData