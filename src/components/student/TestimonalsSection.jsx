import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

const Testimonials = () => {
  return (
    <div className='pb-14 px-8 md:px-0 text-center'>
      <h2 className='text-3xl font-semibold text-gray-800'>Testimonials</h2>
      <p className='md:text-base text-gray-500 mt-3 max-w-xl mx-auto'>
        Hear from our learners as they share their journeys of transformation, success, and how our 
        platform has made a difference in their lives.
      </p>

      {/* Grid Container for Cards */}
      <div className='grid grid-cols-auto gap-8 mt-14 max-w-5xl mx-auto'>
        {dummyTestimonial.map((testimonial, index) => (
          <div key={index} className='text-sm text-left pb-6 rounded-lg bg-white border border-gray-500/10 shadow-[0px_4px_15px_0px_rgba(0,0,0,0.05)] overflow-hidden'>
            
            {/* Top User Section with soft background */}
            <div className='flex items-center gap-4 px-5 py-4 bg-gray-500/5'>
              <img className='h-12 w-12 rounded-full' src={testimonial.image} alt={testimonial.name} />
              <div>
                <h1 className='text-base font-semibold text-gray-800'>{testimonial.name}</h1>
                <p className='text-gray-500/80'>{testimonial.role}</p>
              </div>
            </div>
            
            {/* Bottom Section with Stars, Feedback and Read More */}
            <div className='p-5'>
              {/* Dynamic Star Logic [2:25:00 Logic applied] */}
              <div className='flex gap-0.5 mb-5'>
                {[...Array(5)].map((_, i) => (
                  <img 
                    key={i} 
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank} 
                    alt="star" 
                    className='h-3.5 w-3.5'
                  />
                ))}
              </div>
              <p className='text-gray-500 line-clamp-4'>{testimonial.feedback}</p>
              <a href="#" className='text-blue-500 underline text-sm block mt-6'>Read more</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials