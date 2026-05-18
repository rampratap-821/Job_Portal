import React from 'react'
import HeaderSection from './Header'
import HiringCategory from './HiringCategory'
import HiringLocation from './HiringLocation'
import HiringJobByType from './HiringJobBYType'
import HiringCard from './HiringCard'
import VideoCard from './VideoCard'
import JobCard from './JobCard'
import { useParams } from 'react-router-dom'

const HiringSection = () => {
  const{job} = useParams()
 
  return (
    <div>
      <HeaderSection />

      {/* Parent div */}
      <div className='max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row gap-6'>

        {/* left div */}
        <div className='w-full lg:w-1/4 bg-white p-4 '>
          <div >
            <HiringCategory />
          </div>
          <div className='pt-5'>
            <HiringLocation />
          </div>
          <div className='pt-5'>
            <HiringJobByType />
          </div>
        </div>

        {/* right div */}
        <div className='w-full lg:w-3/4'>
          <HiringCard />
          <VideoCard/>
          <JobCard job = {job}/>
        </div>

      </div>
    </div>
  )
}

export default HiringSection