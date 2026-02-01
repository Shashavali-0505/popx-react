import React  from 'react'
import {Link} from 'react-router'
const Signup = () => {
  
  return (
    <div className='flex justify-center'>
      <div className='min-h-screen w-[30%] border border-gray-300 rounded-lg flex items-start shadow-2xs'>
        <div className='w-full p-7'>
          <h1 className='text-black font-medium text-3xl mb-2'>Create your <br />PopX account</h1>
          <div className='w-100% flex justify-between flex-col'>
            <div>
              <form action="submit" className='mt-5'>
                <fieldset className='mt-5 mb-5'>
                  <legend className='mt-2 mb-2'>Full name <span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  name='name'
                  placeholder='Marry Doe'
                  required
                  />
                  

                  <legend className='mt-2 mb-2'>Phone number <span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='Marry Doe'
                  required
                  />

                  <legend className='mt-2 mb-2'>Email address <span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='Marry Doe'
                  required
                  />

                  <legend className='mt-2 mb-2'>Password<span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='Marry Doe'
                  required
                  />

                  <legend className='mt-2 mb-2'>Company name  <span className='text-red-600'>*</span></legend>
                  <input className='w-full p-2 border rounded-sm border-gray-200'
                  type="text"
                  placeholder='Marry Doe'
                  required
                  />

                  <legend className='mt-2 mb-2 '>Are you an Agency?<span className='text-red-600'>*</span></legend>
                  <input type="radio"  name='agency_name' className='' required/><label htmlFor="agency_name">Yes</label>
                  <input type="radio" name='agency_name' required/><label htmlFor="agency_name">No</label>
                </fieldset>
                <Link to='/login'><button type='submit' className='w-full mt-5 p-3  bg-violet-800 text-white rounded-xl font-semibold cursor-pointer'>Create Account</button></Link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup