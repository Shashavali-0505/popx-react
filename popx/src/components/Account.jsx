import React from 'react'

const Account = () => {
  return (
    <div className='flex justify-center'>
      <div className='min-h-screen w-[30%] border border-gray-300 rounded-lg flex items-start shadow-2xs'>
        <div className='w-full p-5'>
          <h1 className='text-black font-medium text-3xl mb-2'>Account settings</h1>
          <hr className='text-gray-100' />

          <div className=''>
            <div className='flex gap-5 mt-8 mb-8'>
              <div>
                <img src="https://i.pinimg.com/736x/2c/84/01/2c840185326e28d262832f4ae13e5a1a.jpg" className='w-20 h-20 object-cover overflow-auto rounded-full' alt="" />
              </div>
              <div>
                <h1 className='font-bold text-black text-medium'>Marry Doe</h1> 
                <p className='font-small'>Marry@Gmail.com</p>
              </div>
            </div>
            <div>
               <p className='text-gray-600 mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit autem vitae illo dolorum nulla quaerat fugiat. Non, nostrum perspiciatis! Quis</p>
               <hr className='border-dashed border-gray-300'/>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Account