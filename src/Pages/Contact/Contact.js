import React from 'react'
import Navbar from "../../Components/Navbar/Navbar"
import Header from '../../Components/Header/HeaderNew'
import Footer from '../../Components/Footer/Footer'
import GalacticContactForm from './component/Form'
import "./component/ContactStyle.css"

const Contact = () => {
  return (
    <div>
      <Navbar />
      <Header heading="Contact Us" />
      <GalacticContactForm />
      <Footer />
    </div>
  )
}

export default Contact