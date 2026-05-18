import React from 'react'
import ApplyDetailsHero from '../Component/ApplyDetailsHero'
import JobDescription from '../Component/ApplyDetailsDescription'
import JobOverview from '../Component/ApplyDetailsJobOverview'


const ApplyDetails = () => {
  
  
    return (
        <div className="w-full">

            {/* Hero Section */}
            <ApplyDetailsHero/>

            {/* Main Container */}
            <div className="max-w-7xl mx-auto pl-10 py-20">

                {/* Responsive Flex */}
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Left Section */}
                    <div className="w-full lg:w-2/3">
                        <JobDescription />
                    </div>

                    {/* Right Section */}
                    <div className="w-full lg:w-1/3">
                        <JobOverview />
                    </div>

                </div>

            </div>
        </div>
    )
}

export default ApplyDetails