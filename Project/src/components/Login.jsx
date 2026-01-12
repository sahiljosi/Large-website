import React, { useState } from 'react'
import { IoIosCloseCircle } from "react-icons/io";
import { useNavigate, Link } from 'react-router-dom';
import { FaEye , FaEyeSlash  } from "react-icons/fa";
import {toast } from "react-hot-toast"
const Login = () => {

    const navigate = useNavigate()    //use close button top in the form
    const [showPassword, setShowPassword] =useState(false)  //when true then password show and when false than pass text
        
     const [login ,setlogin] =  useState({loginEmail:"", loginPass:""})

  async function handleForm(e){
        e.preventDefault()
        //console.log(login)
        try {
         const response = await fetch('/api/loginuser',{             //login user send to backend url name try and catch code send to backend
            
            method :"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(login)      //login ->data pass kis pe action karana hai send backend data
                                              //go api.js 
            })       
           const result = await response.json()
           //console.log(result)

         if(response.ok){
            if(result.data.userEmail==="admin@gmail.com"){  // admin  email assign and go admin page
            navigate("/admin/dasboard")
            toast.success("Welcome admin")
            }else{
                 toast.success(result.message)
         localStorage.setItem("token",result.token)   //token name key then value local storage me save
         localStorage.setItem("user",result.data._id) //user id save local storage
        // console.log(result)
         navigate("/")

            }
            
         
         }else{
            toast.error(result.message)
         }
           
        } catch (error) {
            toast.error(error)
            
        }
     }

     function handleChange(e){
        setlogin({...login,[e.target.name]:e.target.value})
     }

    return (
        <div className='fixed inset-0 bg-black bg-opacity-45
    backdrop-blur-sm flex justify-center items-center'>
            <div className='bg-white w-full max-w-md p-6
         rounded-xl shadow-xl relative'>
                <button
                    onClick={(() => { navigate("/") })}      /* close button and go homepage */
                    className='absolute top-3 right-3 text-gray-700 hover:text-red-600
             text-xl'>
                    <IoIosCloseCircle />
                </button>
                <h2 className='text-2xl font-bold md-4
            text-purple-500 text-center'>Login To Continue... 😍</h2>
                <form action="" onSubmit={handleForm}>
                    <label htmlFor=""
                        className='block text-sm text-gray-700
                mb-2'>
                        Email</label>
                    <input type="text" name="loginEmail" 
                    value={login.loginEmail}
                    onChange={handleChange}
                    id="" placeholder='Enter Your Email'
                        className='w-full border border-gray-500 px-4 py-2 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-purple-600'
                    />
                    <label htmlFor=""
                        className='block text-sm text-gray-700
                mb-2'>
                        Password</label>

                    <div className='relative' >
                        <input
                            type={showPassword ? "password" : "text"}  // when password true and then show pass otherwise textshow
                            name="loginPass" value={login.loginPass}
                            onChange={handleChange}
                             id="" placeholder='Enter Your Password'
                            className='w-full border border-gray-500 px-4 py-2 rounded-xl
                focus:outline-none focus:ring-2 focus:ring-purple-600'


                        />
                        <button 
                        type='button'
                        onClick={(()=>{setShowPassword(!showPassword)})}   //!showpassword ! show and hide password
                        
                        className='absolute top-3 right-3 hover:text-green-700'>
                       
                       {showPassword? <FaEyeSlash />:<FaEye/>}
                        </button>

                    </div>

                    <button
                        className='w-full bg-purple-500 hover:bg-purple-700 text-white py-2 
                 mt-6 font-semibold rounded'>
                        Login</button>

                </form>
                <p className='text-sm text-center text-gray-600 mt-5'>
                    Don't have an account
                    <Link to={"/reg"}  className='text-green-600 hover:underline'>Register</Link>
                </p>

            </div>

        </div>
    )
}

export default Login


