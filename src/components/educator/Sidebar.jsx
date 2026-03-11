import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const menuItems = [
    { name: 'Dashboard', path: '/educator', icon: assets.home_icon },
    { name: 'Add Course', path: '/educator/add-course', icon: assets.add_icon },
    { name: 'My Courses', path: '/educator/my-courses', icon: assets.my_course_icon },
    { name: 'Student Enrolled', path: '/educator/student-enrolled', icon: assets.person_tick_icon },
  ];

  return (
    <div className='md:w-64 w-16 border-r border-gray-200 min-h-screen text-base flex flex-col bg-white'>
      {menuItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          end={item.path === '/educator'} // Ensures Dashboard isn't always highlighted
          className={({ isActive }) =>
            `flex items-center gap-3 py-3.5 px-4 md:px-8 transition-all duration-200 ${
              isActive 
              ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-700' 
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`
          }
        >
          <img src={item.icon} alt="" className='w-6 h-6' />
          <p className='hidden md:block whitespace-nowrap'>{item.name}</p>
        </NavLink>
      ))}
    </div>
  )
}

export default Sidebar