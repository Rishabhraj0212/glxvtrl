import React from 'react'
import { Link } from 'react-router-dom'
import fb from "../../assets/facebook.png"
import instagram from "../../assets/instagram.jpg"
import twitter from "../../assets/twitter.png"
import "./Footer.css"

const Footer = () => {

    const social = [fb, instagram, twitter]

    return (
        <div>
            <footer>
                <div className="footer-column">
                    <h1>GLX TRVL</h1>
                </div>

                <div className="footer-column">
                    <h2>Useful Links</h2>
                    <div className="links">
                        <Link to="/">Home</Link>
                        <Link to="/training">Training</Link>
                        <Link to="/pricing">Pricing</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                </div>

                <div className="footer-column social">
                    {social.map((item, index) => (
                        <img key={index} src={item} alt={`icon-${index}`} />
                    ))}
                </div>
            </footer>

        </div>
    )
}

export default Footer