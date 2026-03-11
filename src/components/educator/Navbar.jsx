import React from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-4 md:px-8 py-3 border-b border-gray-200 bg-white sticky top-0 z-10'>
      {/* Left Side: Logo */}
      <Link to='/'>
        <img src={assets.logo} alt="Logo" className='w-28 md:w-32 cursor-pointer' />
      </Link>

      {/* Right Side: User Info & Actions */}
      <div className='flex items-center gap-5'>
        <p className='text-gray-600 hidden sm:block'>Hi! GreatStack</p>
        
        {/* Profile Image / User Icon */}
        <div className='w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold cursor-pointer'>
          G
        </div>
      </div>
    </div>
  )
}

export default Navbar