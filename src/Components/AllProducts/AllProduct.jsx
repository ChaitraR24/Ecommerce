import React, { useEffect, useState } from 'react'
import './AllProduct.css'
import delete_icon from '../Assets/delete.png'

const AllProduct = () => {

  const [allproducts,setAllProducts] = useState([]);

  const fetchInfo = async () =>{
    await fetch('http://localhost:4000/allproducts').then((res)=>res.json()).then((data)=>{setAllProducts(data)}); 
  }

  useEffect(()=>{
    fetchInfo();
  },[])

  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type' : 'application/json',
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }
  return (
    <div className='all-products'>
     <h1>All Products</h1>   
     <div className="allproduct-format-main">
      <p>Products</p>
      <p>Title</p>
      <p>Old Price</p>
      <p>New Price</p>
      <p>Category</p>
      <p>Short Description</p>
      <p>Feature</p>
      <p>Delete</p>
     </div>
    <div className="allproducts-list">
      <hr />
      {allproducts.map((product,index)=>{  //here i change index to product.id and ,index
        return <><div key={index} className="listproduct-format-main listproduct-format">
          <img src={product.image} alt="" className="listproduct-product-icon" />
          <p>{product.name}</p>
          <p>${product.old_price}</p>
          <p>${product.new_price}</p>
          <p>{product.category}</p>
          <p>{product.short_description}</p>
          <p>{product.features}</p>
          <img onClick={()=>{remove_product(product.id)}} className="listproduct-removeicon" src={delete_icon} alt="" />

        </div>
        </>
      })}
    </div>
    </div>
  )
}

export default AllProduct
