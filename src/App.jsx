import React, { useState } from 'react'
import { BrowserRouter as Router,Routes,Route, } from 'react-router-dom'
import Home from './Pages/Home'
import Job from './Pages/Job'
import Navbar2 from './Pages/Navbar2'
import Footer from './Pages/Footer'
import JobDetails from './Component/Jobdetails'
import ApplyDetails from './Component/ApplyDetails'
import SubmitResume from './Pages/SubmitResume'
import PostJob from './Pages/PostJob'
import HiringSection from './HiringComponent/HiringSection'
import SingleJob from './Pages/SingleJob'
import Condinates from './Pages/Condinates'
import CondinatesList from './Pages/CondinatesList'
import Employer from './Pages/Employer'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import Navbar from './Pages/Navbar'
import Newsletter from './HomeComponent/NewsLetter'


const App = ()=>{
  
 
 
  return(
    <Router> 
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/job' element={<Job/>}/>
        <Route path='/jobDetails/:match' element={<JobDetails/>}/>
        <Route path='/applyDetails/:id' element={<ApplyDetails/>}/>
        <Route path='/submitResume' element={<SubmitResume/>}/>
        <Route path='/postJob' element={<PostJob/>}/>
        <Route path='/hiring/:job' element={<HiringSection/>}/>
        <Route path='/singleJob' element={<SingleJob/>}/>
        <Route path='/condinate/:id' element={<Condinates/>}/>
        <Route path='/condinateList' element={<CondinatesList/>}/>
        <Route path='/employer' element={<Employer/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Newsletter/>
      <Footer/>
    </Router>
  )
}

export default App;