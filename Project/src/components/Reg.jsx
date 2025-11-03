import React from 'react'
import { useState } from 'react';
import { IoIosCloseCircle } from "react-icons/io";
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {toast} from 'react-hot-toast';

const Reg = () => {



    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)

    const [form, setForm] = useState({ fname: "", email: "", pass: "" })
    async function handleForm(e) {
        e.preventDefault()
        //  console.log(form)
        //try and catch and fetch data send to backend reg comp

        try {
            const response = await fetch('/api/regdata', {           //regdata for url send to backend url regdata
                method: "POST",       //data push backend then use method post
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)        //then go router folder inside file api.js


            })
            const result = await response.json()
            console.log(response)
          //  console.log(result)

            if(response.ok) {
                toast.success(result.message)
                navigate("/login")
            } else {
                toast.error(result.message)
            }

        } catch (error) {
            toast.error(error)

        }

    }

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })         //setForm({...})copy create 
    }

    return (
        <div>

            <div className='fixed inset-0 bg-black bg-opacity-45
           backdrop-blur-sm flex justify-center items-center'>
                <div className='bg-white w-full max-w-md p-6
                rounded-xl shadow-xl relative'>
                    <button
                        onClick={(() => { navigate("/") })}
                        className='absolute top-3 right-3 text-gray-700 hover:text-red-600
                    text-xl'>
                        <IoIosCloseCircle />
                    </button>
                    <h2 className='text-2xl font-bold md-4
                   text-purple-500 text-center'>Create Your Account... 👇</h2>
                    <form action="" onSubmit={handleForm}>
                        <label htmlFor=""
                            className='block text-sm text-gray-700
                       mb-2'>
                            Full Name</label>

                        <input type="text" name="fname" id=""
                            value={form.fname}
                            onChange={handleChange}
                            placeholder='Enter Your Name'
                            className='w-full border border-gray-500 px-4 py-2 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-purple-600'
                        />
                        <label htmlFor=""
                            className='block text-sm text-gray-700
                       mb-2'>
                            Email</label>

                        <input type="text" name="email" id=""
                            value={form.email}
                            onChange={handleChange}
                            placeholder='Enter Your Email'
                            className='w-full border border-gray-500 px-4 py-2 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-purple-600'
                        />
                        <label htmlFor=""
                            className='block text-sm text-gray-700
                       mb-2'>
                            Password</label>

                        <div className='relative' >
                            <input
                                type={showPassword ? "password" : "text"}  // when password true and then show pass 
                                name="pass" id=""
                                value={form.pass}
                                onChange={handleChange}
                                placeholder='Enter Your Password'
                                className='w-full border border-gray-500 px-4 py-2 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-purple-600'


                            />
                            <button
                                type='button'
                                onClick={(() => { setShowPassword(!showPassword) })}   //!showpassword ! show and hide password

                                className='absolute top-3 right-3 hover:text-green-700'>

                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>

                        </div>

                        <button
                            className='w-full bg-purple-500 hover:bg-purple-700 text-white py-2 
                        mt-6 font-semibold rounded'>
                            Register</button>

                    </form>
                    <p className='text-sm text-center text-gray-600 mt-5'>
                        Already have an account
                        <Link to={"/login"} className='text-green-600 hover:underline'>Login</Link>
                    </p>

                </div>

            </div>



        </div>
    )
}

export default Reg