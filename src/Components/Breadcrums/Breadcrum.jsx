import React from 'react'
import './Breadcrum.css'
import arrow_icon from '../Assets/right-arrow.png'


const Breadcrum = (props) => {
    const {product} = props;
  return (
    <div className='breadcrum'>
      HOME <img src={arrow_icon} style={{width:"20px"}} alt="" /> SHOP <img src={arrow_icon} style={{width:"20px"}} alt="" /> {product.category} <img src={arrow_icon} style={{width:"20px"}} alt="" /> {product.name}
    </div>
  )
}

export default Breadcrum
