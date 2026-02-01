import React from 'react'
import { Link } from 'react-router'

const Login = () => {
  return (
    <div className='flex justify-center'>
      <div className='min-h-screen w-[30%] border border-gray-300 rounded-lg flex items-start shadow-2xs'>
        <div className='w-full p-7'>
          <h1 className='text-black font-bold text-3xl mb-2'>Sign in to your <br /> PopX Account</h1>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.</p>
          <div className='w-100%'>
            <form action="submit" className='mt-5'>
                <fieldset className='mt-5 mb-5'>
                  
                  <legend className='mt-2 mb-2'>Email address <span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='email address'
                  required
                  />

                  <legend className='mt-2 mb-2'>Password<span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='password'
                  required
                  />
                </fieldset>
              </form>

              <Link to='/account'><button className='w-full  mb-5 p-3 bg-gray-300  rounded-xl text-white font-semibold cursor-pointer hover:bg-violet-600 hover:text-white'>Login</button></Link>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login