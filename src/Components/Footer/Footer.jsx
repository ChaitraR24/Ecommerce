import React from 'react'
import './Footer.css'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='footer'>
      <p>© 2025 Smart Electronics. All rights reserved.</p>

      <p>
        Made with 💪 using MERN Stack | <Link to="/about">About Us</Link>
      </p>
    </div>
  )
}

export default Footer
