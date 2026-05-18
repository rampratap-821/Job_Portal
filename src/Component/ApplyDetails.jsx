import React from 'react'
import ApplyDetailsHero from './ApplyDetailsHero'
import JobDescription from './ApplyDetailsDescription'
import JobOverview from './ApplyDetailsJobOverview'
import { useParams } from 'react-router-dom'

const ApplyDetails = () => {
    const{id} = useParams()
  
    return (
        <div className="w-full">

            {/* Hero Section */}
            <ApplyDetailsHero  id = {id}/>

            {/* Main Container */}
            <div className="max-w-7xl  px-5 py-20">

                {/* Responsive Flex */}
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Left Section */}
                    <div className="w-full lg:w-2/3">
                        <JobDescription />
                    </div>

                    {/* Right Section */}
                    <div className="w-full lg:w-1/3">
                        <JobOverview id = {id}/>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default ApplyDetails