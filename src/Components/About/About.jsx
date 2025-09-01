import React from 'react'
import './About.css'

const About = () => {
    return (
        <div className='about'>
            <div className="about-container">
                <h1>About Us</h1>
                <hr />
                <p> Welcome to <span>Smart Electronics</span>, your one-stop destination
                    for the latest and trendiest smart gadgets. From smartwatches to
                    headphones and accessories, we bring you high-quality products at
                    affordable prices.
                </p>
                <p>
                    Our mission is to make technology simple, stylish, and accessible for
                    everyone. We carefully curate our collection to ensure that you always
                    get the best value and the newest innovations in the market.
                </p>
                <p className="highlight">
                    This website is built as part of a MERN Stack Project to showcase
                    e-commerce features like login, signup, cart, and an admin panel for
                    product management.
                </p>
            </div>

        </div>
    )
}

export default About
