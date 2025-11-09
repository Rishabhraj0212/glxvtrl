import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import GalacticHeroSection from './components/Hero'
import "../Home/HomeStyles.css"
import About from './components/About'
import Service from './components/Service'
import CallToAction from './components/CallToAction'
import Faq from './components/Faq'
import Footer from '../../Components/Footer/Footer'

const Home = () => {
  return (
    <div >
        <Navbar />
        <GalacticHeroSection   />
        <About heading="About us"/>
        <Service  />
        <CallToAction />
        <Faq />
        <Footer />
    </div>
  )
}

export default Home