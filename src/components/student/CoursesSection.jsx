import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {

  const { allCourses } = useContext(AppContext)

  return (
    <div className='py-12 lg:px-32 md:px-16 px-6'>
      <h2 className='text-3xl font-semibold text-gray-800'>Learn from the best</h2>

      <p className='text-sm md:text-base text-gray-500 mt-3 max-w-2xl'>
        Discover our top-rated courses across various categories. From coding and business to art and design,
        find the perfect course to enhance your skills.
      </p>

      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:my-14 my-10'>
        {allCourses.slice(0, 4).map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </div>

      <Link
        to={'/course-list'}
        onClick={() => scrollTo(0, 0)}
        className='text-gray-600 border border-gray-400 px-8 py-2 rounded hover:bg-gray-100 transition'
      >
        Show all courses
      </Link>
    </div>
  )
}

export default CoursesSection