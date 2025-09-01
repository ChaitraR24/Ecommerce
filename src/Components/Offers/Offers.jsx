import React from 'react'
import './Offers.css'
import { useNavigate } from 'react-router-dom'

const Offers = () => {
  const navigate = useNavigate();

  const handleClick = ()=>{
    navigate("/phones")
  }
  return (
    <div className='offers'>
        <div className="offers-left">
       <h1>ElectroMart Deals</h1>
       <h1>Smart Picks for You</h1>
       <p>“Limited stock available – order fast 🚀”</p>
       <button onClick={handleClick}>Own It Now</button>
        </div>

        <div className="offers-right">
            <img src="https://www.standard-insurance.com/images/standard-insurance/standard-insurance-advisor.png?auto=format&fit=max&w=1200" alt="" />

        </div>
      
    </div>
  )
}

export default Offers
