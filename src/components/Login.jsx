import React from 'react'

const Login = () => {
  return (
   <div className='min-h-screen flex items-center justify-center w-full'>
       <div className='bg-white shadow-md rounded-lg px-8 py-6 max-w-md '>
        <h1 className='text-2xl font-bold mb-4'>Admin pannal</h1>
        <form onSubmit={onSubmitHandler}>
            <div className='mb-3 min-w-72'>
                <p className='text-sm font-medium text-gray-700 mb-2'>Email Address</p>
                <input  
                // onChange={(e)=>setEmail(e.target.value)} value={email} 
                className='rounded-md w-full px-3 py-2 border border-gray-300 outline-non' type="email" placeholder='your@email.com' required />
            </div>
            <div className='mb-3 min-w-72'>
                <p className='text-sm font-medium text-gray-700 mb-2'>password</p>
                <input 
                // onChange={(e)=>setPassword(e.target.value)} value={password} 
                className='rounded-md w-full px-3 py-2 border border-gray-300 outline-non'  type="password" placeholder='Enter your password'required />
            </div>
            <button className='mt-2 w-full py-2 px-4 rounded-md  text-white bg-black' type='submit'>login</button>
        </form>
       </div>
    </div>
  )
}

export default Login
