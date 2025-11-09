import React from 'react'
import aboutImg from "../../../assets/aboutImg.jpg"

const About = ({heading}) => {
return (
    <>
        <h1 className='heading'>{heading}</h1>
        <section className='about'>
            <img src={aboutImg} alt="Space exploration" />
            <div className='content'>
                {/* <h2>About Us</h2> */}
                <p>
                    We are a crew of cosmic dreamers, driven by an unshakable passion for the stars.
                    Our mission is simple yet boundless — to bring the wonders of space closer to everyone
                    and ignite curiosity about the great beyond. Together, we’re charting new worlds,
                    uncovering hidden galaxies, and unlocking the secrets of the universe.
                    Join us as we journey through the cosmos — where exploration meets imagination.
                </p>
            </div>
        </section>
    </>
);

}

export default About

