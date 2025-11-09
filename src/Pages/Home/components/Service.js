import React, { useRef } from 'react'
import service1 from "../../../assets/service1.jpeg"
import service2 from "../../../assets/service2.jpeg"
import service3 from "../../../assets/service3.jpeg" 
import service4 from "../../../assets/service4.jpeg"
import { FaRegArrowAltCircleLeft, FaRegArrowAltCircleRight } from 'react-icons/fa'

const GalaxyServicesCarousel = () => {
  const carouselRef = useRef(null)

  const computeScrollAmount = (el) => {
    if (!el) return 300
    const visible = el.clientWidth || 300
    // prefer 70% of visible width for nicer paging
    const preferred = Math.round(visible * 0.7)
    return Math.max(150, preferred)
  }

  const handleScrollLeft = () => {
    const el = carouselRef.current
    if (!el) return
    const amount = computeScrollAmount(el)
    // debug log
    console.log('handleScrollLeft clicked — scrollLeft before:', el.scrollLeft, 'amount:', amount)
    
    // Check if we're at the start - if so, loop to the end
    if (el.scrollLeft <= 0) {
      el.scrollTo({ left: el.scrollWidth - el.clientWidth, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: -amount, behavior: 'smooth' })
    }
  }

  const handleScrollRight = () => {
    const el = carouselRef.current
    if (!el) return
    const amount = computeScrollAmount(el)
    console.log('handleScrollRight clicked — scrollLeft before:', el.scrollLeft, 'amount:', amount)
    
    // Check if we're at the end - if so, loop to the start
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
    } else {
      el.scrollBy({ left: amount, behavior: 'smooth' })
    }
  }


  return (
    <div className='service'>
      <h2>Our Services</h2>
      
      <button type="button" className="service-scroll-btn left" onClick={handleScrollLeft} aria-label="Scroll left" title="Previous">
        <FaRegArrowAltCircleLeft size={36} color="#fff" />
      </button>

      <div className="content" ref={carouselRef}>
        <img src={service1} alt="Service 1" />
        <img src={service2} alt="Service 2" />
        <img src={service3} alt="Service 3" />
        <img src={service4} alt="Service 4" />
        <img src={service1} alt="Service 1" />
        <img src={service2} alt="Service 2" />
        <img src={service3} alt="Service 3" />
        <img src={service4} alt="Service 4" />
      </div>

      <button type="button" className="service-scroll-btn right" onClick={handleScrollRight} aria-label="Scroll right" title="Next">
        <FaRegArrowAltCircleRight size={36} color="#fff" />
      </button>               
      
    </div>
  )
}

export default GalaxyServicesCarousel