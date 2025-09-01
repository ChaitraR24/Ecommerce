import React, { useContext } from 'react'
import './ProductDisplay.css'
import { Context } from '../../Context/Context';

const ProductDisplay = (props) => {
    const { product } = props;
    const {addToCart} = useContext(Context);
    return (
        <div className='productdisplay'>
            <div className="productdisplay-left">
                <div className="productdisplay-img-list">
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                </div>
                <div className="productdisplay-img">
                    <img className='productdisplay-main-img' src={product.image} alt="" />
                     {/* <p>Report an issue with this product</p> */}
                      <div className="productdisplay-right-color">
                           <h1>Choose Color</h1>
                        <div className="productdisplay-right-colors">
                           
<div className="color-circle" style={{ backgroundColor: '#1C1C1C', height:'40px', width:'40px', borderRadius:'50%' }}></div> {/* Phantom Black */}
<div className="color-circle" style={{ backgroundColor: '#C0C0C0',  height:'40px', width:'40px', borderRadius:'50%'}}></div> {/* Starlight Silver */}
<div className="color-circle" style={{ backgroundColor: '#3CB371', height:'40px', width:'40px', borderRadius:'50%'}}></div> {/* Aurora Green */}
<div className="color-circle" style={{ backgroundColor: '#800080' , height:'40px', width:'40px', borderRadius:'50%'}}></div> {/* Cosmic Purple */}
<div className="color-circle" style={{ backgroundColor: '#CD7F32' , height:'40px', width:'40px', borderRadius:'50%'}}></div> {/* Mystic Bronze */}

                        </div>
                     
                    </div>
                 
                </div>
               
            </div>
            <div className="productdisplay-right">
                <h1>{product.name}</h1>
                <div className="productdisplay-right-star">
                    &#9733; &#9733; &#9733; &#9733; &#9734; 
                    <p>(809)</p>
                </div>
                <div className="productdisplay-right-prices">
                    <div className="productdisplay-right-price-old">
                        ${product.old_price}
                    </div>
                    <div className="productdisplay-right-price-new">
                        ${product.new_price}
                    </div>
                     </div>
                    <div className="productdisplay-right-description">
                         <h2>{product.short_description}</h2>
                           <div className='abtitem'>
                        <strong>About the Item:</strong>
                        <ul>
                            {product.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                    </div>
                   
                    <button  onClick={()=>{addToCart(product.id)}} className='add-to-cart'>ADD TO CART</button>
                </div>
            </div>

       
    )
}

export default ProductDisplay
