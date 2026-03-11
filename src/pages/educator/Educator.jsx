import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/educator/Navbar'
import Sidebar from '../../components/educator/Sidebar'
import Footer from '../../components/student/Footer'

const Educator = () => {
  return (
    <div className='text-default min-h-screen bg-white'>
      {/* 1. Top Navbar */}
      <Navbar />

      <div className='flex'>
        {/* 2. Permanent Sidebar on the left */}
        <Sidebar />

        {/* 3. Dynamic Content Area on the right */}
        <div className='flex-1 h-[calc(100vh-65px)] overflow-y-scroll bg-gray-50 p-4 md:p-8'>
          <Outlet />
        </div>
      </div>
      
      {/* 4. Footer at the bottom */}
      <Footer />
    </div>
  )
}

export default Educator