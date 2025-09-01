import React, { useEffect, useState } from 'react'
import './Popular.css'
// import  data_products from '../Assets/data'
import Item from '../Item/Item'


const Popular = () => {

  const [smartlifeProducts,setSmartlifeProducts] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:4000/smartlifecoll')
    .then((response)=>response.json())
    .then((data)=>setSmartlifeProducts(data));
  },[])


  return (
    <div className='popular'>
      <h1>Smart Life Collection</h1>
       <hr />
       <div className="popular-item">
        {smartlifeProducts.map((item,i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
       </div>
    </div>
    
  )
}

export default Popular
