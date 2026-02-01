import React from 'react'
import { Link } from 'react-router'

const Welcome = () => {
  return (
    <div className='flex justify-center'>
      <div className='min-h-screen w-[30%] border border-gray-300 rounded-lg flex items-end shadow-2xs'>
        <div className='w-full p-7'>
          <h1 className='text-black font-bold text-3xl mb-2'>Welcome to PopX</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.</p>
          <div className='w-100%'>
            <Link to='/signup'><button className='w-[100%] mt-5 mb-5 p-3  bg-violet-800 text-white rounded-xl font-semibold cursor-pointer'>Create Account</button></Link>
            <Link to='/login'><button className='w-full  mb-5 p-3 bg-purple-400  rounded-xl text-black font-semibold cursor-pointer'>Already Registered? Login</button></Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Welcome