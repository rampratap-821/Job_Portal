import JobDetailsHero from './JobDetailsHero'
import JobsByCategory from './JobDetailsCategory'
import JobsByLocation from './JobDetailsLocation'
import JobsByTypes from './JobDetailsTypes'
import JobProCard from './JobDetailsProCard'
import JobList from './JobDetailsList'
import Navbar2 from '../Pages/Navbar2'
import { useParams } from 'react-router-dom'

const Jobdetails = () => {
    const { match } = useParams();

    return (
        <>
            <div>
                <JobDetailsHero />

                <div className=' px-4 sm:px-6 lg:px-10'>
                    
                    {/* Heading */}
                    <h1 className='text-lg sm:text-xl md:text-2xl font-bold mb-4 pt-6 sm:pt-10'>
                        Search completed. Found {match} matching records.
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
                            <JobList match={match} />
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Jobdetails