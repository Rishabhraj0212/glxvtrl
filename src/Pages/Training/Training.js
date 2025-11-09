import React from 'react'
import Navbar from "../../Components/Navbar/Navbar"
import Header from '../../Components/Header/HeaderNew'
import Footer from '../../Components/Footer/Footer'
import About from "../Home/components/About"

const Training = () => {
  return (
    <div>
      <Navbar />
      <Header heading="Training page" />
      <About heading="Training"/>
      <Footer />
    </div>
  )
}

export default Training

