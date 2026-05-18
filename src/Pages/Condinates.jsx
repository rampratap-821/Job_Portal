import React from 'react'
import ProfileCard from '../Condinates/ProfileCard'
import JobsByCategory from '../ComponentTwo/JobByCategory'
import JobsByLocation from '../ComponentTwo/JobByLocation'
import JobsByTypes from '../ComponentTwo/JobByTypes'
import JobProCard from '../ComponentTwo/JobProCard'

const Condinates = () => {
  return (
    // Main Container: Padding aur background setup
    <div className="min-h-screen  p-4 md:p-8">
      
      {/* Parent div: 
          flex-col (mobile pe upar-niche) 
          lg:flex-row (badi screens pe side-by-side) 
      */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* Left div: Profile Card 
            lg:w-2/3 (Desktop pe 66% width lega)
        */}
        <div className="w-full lg:w-2/3">
          <ProfileCard />
        </div>

        {/* Right div: Sidebar Components 
            lg:w-1/3 (Desktop pe 33% width lega)
        */}
        <div className="w-full lg:w-1/3 space-y-6">
          
          {/* Card Wrapper: Mobile pe grid dikhega, tablet/desktop pe single column stack */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">
            
            <div className="  ">
              <JobsByCategory />
            </div>

            <div className="  ">
              <JobsByLocation />
            </div>

            <div className="  ">
              <JobsByTypes />
            </div>

            <div className="  ">
              <JobProCard />
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Condinates