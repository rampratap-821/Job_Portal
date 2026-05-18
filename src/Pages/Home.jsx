import React from 'react'
import JobHeroSection from '../HomeComponent/JobHeroSection'
import TopHiring from '../HomeComponent/TopHiring'
import RecentJobs from '../HomeComponent/RecentJob'
import JobStats from '../HomeComponent/JobState'
import BestDeals from '../HomeComponent/BestDeals'
import RecentResumes from '../HomeComponent/RecentResume'
import Testimonials from '../HomeComponent/Testimonials'
import PricingPlan from '../HomeComponent/PricingPlan'
import JobAppHero from '../HomeComponent/JobAppHero'
import CareerAdvice from '../HomeComponent/CareerAdvice'
import Newsletter from '../HomeComponent/NewsLetter'

const Home = () => {
  return (
    <div className='pb-20'>
      <JobHeroSection/>
      <TopHiring/>
      <RecentJobs/>
      <JobStats/>
      <BestDeals/>
      <RecentResumes/>
      <Testimonials/>
      <PricingPlan/>
      <JobAppHero/>
      <CareerAdvice/>
      {/* <Newsletter/> */}
    </div>
  )
}

export default Home
