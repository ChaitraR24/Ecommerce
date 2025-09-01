import React, { useEffect, useState } from 'react'
import './SmartCollection.css'
// import smartCollection from '../Assets/SmartCollection'
import Item from '../Item/Item'

const SmartCollection = () => {

  const [smartCollection,setSmart_collection] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:4000/smartstylecollection')
    .then((response)=>response.json())
    .then((data)=>setSmart_collection(data))
  },[])
  return (
    <div className='smart-collection'>
        <h1>SmartStyle Collection</h1>
        <hr />
        <div className="collections">
            {smartCollection.map((item,i)=>{
             return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>   
            })}
        </div>
      
    </div>
  )
}

export default SmartCollection
