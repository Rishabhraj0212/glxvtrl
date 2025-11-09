import React from 'react'
import Navbar from "../../Components/Navbar/Navbar"
import Header from '../../Components/Header/HeaderNew'
import Footer from '../../Components/Footer/Footer'
import Card from './Component/Card'

import "./PricingStyle.css"

const Pricing = () => {
  return (
    <div>
      <Navbar />
      <Header heading="Pricing"  />
      <Card />
      <Footer />
    </div>
  )
}

export default Pricing

