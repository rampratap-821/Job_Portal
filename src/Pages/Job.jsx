import React from 'react'
import JobHeroSection from '../ComponentTwo/JobHeroSection'
import JobsByCategory from '../ComponentTwo/JobByCategory'
import JobsByLocation from '../ComponentTwo/JobByLocation'
import JobsByTypes from '../ComponentTwo/JobByTypes'
import JobProCard from '../ComponentTwo/JobProCard'
import JobList from '../ComponentTwo/JobDetailsList'
import Navbar2 from './Navbar2'

const Job = () => {
  return (
    <>
      <div>
        <JobHeroSection />

        <div className=' px-4 sm:px-6 lg:px-10'>
          
          {/* Heading */}
          <h1 className='text-lg sm:text-xl md:text-2xl font-bold mb-4 pt-6 sm:pt-10'>
            Search completed. Found matching records.
          </h1>

          {/* GRID LAYOUT */}
          <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 pb-10'>

            {/* LEFT SIDEBAR */}
            <div className='lg:col-span-1 space-y-5'>
              <JobsByCategory />
              <JobsByLocation />
              <JobsByTypes />
              <JobProCard />
            </div>

            {/* RIGHT CONTENT */}
            <div className='lg:col-span-3'>
              <JobList />
            </div>

          </div>

        </div>
      </div>
    </>
  )
}

export default Job