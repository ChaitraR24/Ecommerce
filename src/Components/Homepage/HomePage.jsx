import React from 'react'
import './HomePage.css'
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleClick = ()=>{
    navigate("/phones")
  }
  return (
    <div className='homepage'>
        <div className='homeright'>
         <h2 className='typing'>Upgrade Your Tech</h2>
         <p>Discover the latest Mobiles, Laptops & Gadgets</p>
         <button onClick={handleClick}>Shop Now</button>
        </div>

        <div className="homeleft">
         <img src=" https://png.pngtree.com/png-vector/20240509/ourmid/pngtree-a-women-holding-smartphone-and-pointing-aside-advertising-something-png-image_12384378.png"  style={{height:'500px'}} alt="" />
        </div>
      
    </div>
  )
}

export default HomePage
