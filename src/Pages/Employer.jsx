import React from 'react'
import HeroSection from '../Employer/HeroSection'
import CompanyList from '../Employer/CompanyList'
import JobsByCategory from '../Condinates/JobByCategori'
import JobsByLocation from '../Condinates/JobByLocation'
import JobsByTypes from '../Condinates/JobByTypes'
import JobProCard from '../Condinates/JobProCard'

const Employer = () => {
    return (
        <div>
            <HeroSection />
            {/* parent div */}
            <div className='flex'>
                {/* left div */}
                <div className='w-[75%]'>
                    <CompanyList />
                </div>

                {/* right div */}
                <div>
                    <JobsByCategory />
                    <JobsByLocation />
                    <JobsByTypes />
                    <JobProCard />
                </div>
            </div>
        </div>
    )
}

export default Employer
