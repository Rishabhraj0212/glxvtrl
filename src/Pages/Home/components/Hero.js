import React from 'react'
import video from "../../../assets/space.mp4"
import { Link } from 'react-router-dom'

const GalacticHeroSection = () => {
    return (
        <div className='hero'>
            <video src={video} autoPlay loop muted style={{ width: "100%", height: "100vh", objectFit: "cover" }} />

            <div className='content'>
                <h1>Travel. Galaxies.</h1>
                <p>Explore the universe like never before. Join us on a journey through the stars.</p>

                <div className='buttons'>
                    <Link to="/Training">Try now</Link>
                    <Link to="/Contact">Launch</Link>
                </div>
            </div>
        </div>


    )
}

export default GalacticHeroSection