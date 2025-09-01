import React , {useEffect,useState} from 'react'
import './ViewProducts.css'

const ViewProducts = () => {
    const [allproducts,setAllProducts] = useState([]);

    const fetchInfo = async () => {
        await fetch('http://localhost:4000/allproducts')
        .then((res) => res.json())
        .then((data) =>{
            setAllProducts(data);
        });
    };

    useEffect(() =>{
        fetchInfo();
    },[]);
  return (
    <div className='all-products'>
        <h1>All Products</h1>
        <div className="allproduct-format-main">
             
            <p>Image</p>
            <p>Title</p>
            <p>Old Price</p>
            <p>New Price</p>
            <p>Category</p>
            <p>Short Description</p>
            <p>Feature</p>
            <p>ID</p>
             
        </div>

        <div className="allproducts-list">
            <hr />
            {allproducts.map((product,index)=> {
                return (
            <div key={index} className='listproduct-format-main listproduct-format'>
             
                <img src={product.image} alt=""  className='listproduct-product-icon'/>
                <p>{product.name}</p>
                <p>${product.old_price}</p>
                <p>${product.new_price}</p>
                <p>{product.category}</p>
                <p>{product.short_description}</p>
                 <p>{product.features}</p>
                   <p className='pid'>{product.id}</p> 
                   
            </div>
                );
            })}
        </div>
      
    </div>
  );
};

export default ViewProducts
