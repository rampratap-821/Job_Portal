import React from 'react'
import CandinateListHeroSection from '../Condinates/CondinatesListHeroSection'
import JobsByCategory from '../Condinates/JobByCategori'
import JobsByLocation from '../Condinates/JobByLocation'
import JobsByTypes from '../Condinates/JobByTypes'
import JobProCard from '../Condinates/JobProCard'
import UserCards from '../Condinates/UserCard'

const CondinatesList = () => {
  return (
    <div>
      <CandinateListHeroSection />

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* LEFT SIDEBAR */}
          <div className="lg:col-span-1 space-y-6">
            <JobsByCategory />
            <JobsByLocation />
            <JobsByTypes />
            <JobProCard />
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-3">
            <UserCards />
          </div>

        </div>
      </div>
    </div>
  )
}

export default CondinatesList