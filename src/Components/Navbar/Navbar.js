import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { FaTimes,FaBars } from 'react-icons/fa';



const Navbar = () => {

const [ click, setClick ] = useState(false)

const toggleMobileMenu = () => {
    setClick(!click);
}

const [color, setColor] = useState("")

const updateNavbarBackground = () => {
    if(window.scrollY >= 200) {
        setColor(true)
    } else {
        setColor(false)
    }
}

window.addEventListener("scroll", updateNavbarBackground)

    return (
        <nav className={color ? "color":"menu"}>
            <div className='logo'>
                <h1>GLXTRVL</h1>
            </div>

            <div className={click?"menu active":"menu"}>
                <Link to="/">Home</Link>
                <Link to="/pricing">Pricing</Link>
                <Link to="/training">Training</Link>
                <Link to="/contact">Contact</Link>
            </div>

            <div className='hamburger' onClick={toggleMobileMenu}>
                {click ? (<FaTimes size={30} style={{ color: '#fff' }} />)
                : (<FaBars size={30} style={{ color: '#fff' }} />)}
            </div>
        </nav>


    )
}

export default Navbar