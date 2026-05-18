import React from 'react'
import HeroSection from '../Blog/HeroSection'
import BlogCardOne from '../Blog/BlogCardOne'
import JobsByCategory from '../Blog/JobByCategori'
import JobProCard from '../Blog/JobProCard'

const Blog = () => {
    return (
        <div>
            <HeroSection />

            {/* Container */}
            <div className="max-w-7xl mx-auto px-4 py-10">
                
                {/* Main Layout */}
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Left Side (Blog Content) */}
                    <div className="w-full lg:w-2/3">
                        <BlogCardOne />
                    </div>

                    {/* Right Side (Sidebar) */}
                    <div className="w-full lg:w-1/3 space-y-6">
                        <JobsByCategory />
                        <JobProCard />
                    </div>

                </div>

            </div>
        </div>
    )
}

export default Blog