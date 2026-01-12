//  import React, { useState } from 'react'
//  import logoimage from "../assets/logo.png"
//  import { FaSearch ,FaHome ,FaCartPlus,FaRegUserCircle,FaBars,FaTimes}
  
//   from "react-icons/fa"; // faSearch ->group firstname Fa match multiple import
// import { Link } from 'react-router-dom';
 
//  const Navbar = () => {


//   const [isopen,setIsOpen]= useState(true)    //close button make use state value false ,true
//    return (
//      <nav className='bg-gradient-to-r from-purple-100 via-white to-white
//      shadow-md fixed top-0 left-0 right-0 z-50'>
//       <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
//         <div className='flex items-center justify-between h-16'>
//           {/* logo */}
//           <div>
//             <img src={logoimage} alt="" className='h-28  w-auto' />     {/*  w-auto ->width responsive */}
//           </div>
//           {/* search bar */}
//           <div className='flex-1 mx-4'>
//             <div className='relative'>
//               <input type="text" name="" id="" 
//               className='w-full bg-gray-200 rounded-full
//               pl-4 pr-10 py-2 shadow-sm text-sm focus:outline-none
//               focus:ring-2 focus:ring-purple-500'
//               placeholder='Search More ,Products...'
//               />
//               <FaSearch className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 
//               text-lg'/>
//             </div>

//           </div>
//           {/* Menu */}
//           <div className='hidden md:flex space-x-6 items-center'> {/* home contact cart 3 center responive pro use md768*/}
//             <Link className='text-gray-700 hover:text-purple-600'>  
//             <FaHome className='text-xl'/>
//             </Link>
//             <Link className='text-gray-700 hover:text-purple-600'>
//             <FaCartPlus className='text-xl'/>
//             </Link>
//             <Link className='text-gray-700 hover:text-purple-600'>
//             <FaRegUserCircle className='text-xl'/>
//             </Link>
//           </div>
//           {/* Toggle */}
//           <div className='md:hidden'>   {/* medium device show*/}
//           <button className='text-2xl text-purple-600'>
//              {isopen?  <FaTimes/>:<FaBars/>}
//              </button>



//           </div>
//           {/* mobil view */}
//           <div className='md:hidden bg-white px-4 pt-2 pb-4
//           space-y-2 shadow-md'>
//             <Link className='block text-gray-800
//             hover:text-purple-500'>Home</Link>

//             <Link   className='block text-gray-800
//             hover:text-purple-500'  > Cart</Link>

//             <Link  className='block text-gray-800
//             hover:text-purple-500' >User</Link>
//           </div>
//         </div>
//       </div>
      
//      </nav>
//    )
//  }
 
//  export default Navbar

import React, { useState } from 'react'
import LogoShopping from "../assets/logo.png"
import { FaSearch , FaHome ,FaCartPlus ,FaRegUserCircle , FaBars ,FaTimes } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { GrContact } from "react-icons/gr";
import SearchData from './SearchData';
import { IoLogOut } from "react-icons/io5";
import toast from 'react-hot-toast';
const Navbar = () => {

    const [isOpen,setIsOpen] = useState(false) 
       const [showSearch, setShowSearch] = useState(false)
        const  navigate =  useNavigate()


       let token = localStorage.getItem("token")  //token get localstorage

    function toggleMenu() {
      setIsOpen(!isOpen)
    }
     function handlelogout(){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
        toast.success("Logout Successfully")
        navigate("/")
     }
 //  console.log(showSearch)
  return (
    <nav className='bg-gradient-to-r from-purple-100 via-white to-white shadow-md fixed top-0 left-0 right-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16 relative'>
            {/* Logo */} 
            <div>
                <img src={LogoShopping} alt="" className='h-28 w-auto'/>
            </div>
            {/* Search bar */}
            <div className='flex-1 mx-4'>
                    <div className='relative'>
                        <input type="text" name="" id=""
                        className='w-full bg-gray-200 rounded-full pl-4 pr-10 py-2 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-purple-500'
                        placeholder='Serach for fruits, electronics and more...'
                        onFocus={()=>{setShowSearch(true)}}
                        readOnly
                        />
                        <FaSearch className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 text-lg'/>
                    </div>
            </div>
            {/* Menu */}
            <div className='hidden md:flex space-x-6 items-center'>
                <Link  to = {"/"} className='text-gray-700 hover:text-purple-600'>
                    <FaHome className='text-xl' />
                </Link>
                 < Link  to={"/query"}  className='text-gray-700 hover:text-purple-600'>
                <GrContact className='text-xl'/>
                </Link>
                <Link  to={'/cart'} className='text-gray-700 hover:text-purple-600'>
                <FaCartPlus className='text-xl'/>
                </Link>


                {
                  !token ?  <Link  to={'/login'} className='text-gray-700 hover:text-purple-600'>
                <FaRegUserCircle className='text-xl'/>
                </Link>:<IoLogOut
                
                className='text-2xl font-semibold text-red-500 hover:cursor-pointer
                 hover:text-red-700'
                 onClick={handlelogout}
                />
                }

               
  
            </div>
            {/* Toggle */}

            <div className='md:hidden'>
                <button onClick={toggleMenu} className='text-2xl text-purple-600'>
                    {isOpen? <FaTimes/>:<FaBars/>}  {/*agar isopen true then show fatimes open otherwise false fabars show       */}   
                </button>
            </div>

            {/* Mobile-View */}

         {
            isOpen && <div className='md:hidden bg-white px-10 pt-2 pb-4 space-y-2 shadow-2xl
            absolute top-16 right-0'>
                <Link  to={"/"}  className='block text-gray-800 hover:text-purple-600'>Home</Link>
                <Link to={"/query"} className='block text-gray-800 hover:text-purple-600'>Contact</Link>
                <Link className='block text-gray-800 hover:text-purple-600'>Cart</Link>

                {
                  !token ? <Link to={"/login"} className='block text-gray-800 hover:text-purple-600'>User</Link>:
                  <buton onClick={handlelogout}>Logout</buton>
                }
                {/* <Link to={"/login"} className='block text-gray-800 hover:text-purple-600'>User</Link> */}
            </div>
         }   

        </div>
      </div>
      {showSearch && <SearchData onclose = {setShowSearch }/> }   {/* logic for search baar onclose props key */}
    </nav>
  )
}

export default Navbar