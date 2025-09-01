import React, { useContext } from 'react'
import './CartItem.css'
import { Context } from '../../Context/Context'
import cross_icon from '../Assets/close.png'
import { useNavigate } from "react-router-dom";

const CartItem = () => {
    const {all_product,cartItems,removeFromCart} = useContext(Context)

    const navigate = useNavigate();


     const handleCheckout = () => {
      const totalItems = Object.values(cartItems).reduce((acc, curr) => acc + curr, 0);

      if (totalItems === 0) {
    alert("Your cart is empty. Please add items before proceeding.");
  }
    else {
    navigate("/confirmation"); 
  }
};

const getTotalAmount = () => {
  let total = 0;
  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      let product = all_product.find((e) => e.id === Number(item));
      total += product.new_price * cartItems[item];
    }
  }
  return total;
};


  return (
    <div className="cart-page">
    <div className='cartitems'>
      <div className="cartitems-header">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
     <hr />

      {all_product.map((e)=>{
        if(cartItems[e.id]>0){
            return(
            <div key={e.id} className='cartitems-row'>
       
        <img src={e.image} alt=""  className='cartitems-product-img'/>
        <p  className="cartitems-name">{e.name}</p>
        <p  className="cartitems-price">{e.new_price}</p>
       <div className="cartitems-quantity-box">
                {cartItems[e.id]}
              </div>
              <p className="cartitems-total">₹{e.new_price * cartItems[e.id]}</p>
        <img src={cross_icon}  alt="" onClick={()=>{removeFromCart(e.id)}} className="cartitems-remove"/>
 
   
      </div>
      )};
        return null;
      })}


      <div className="purchase-total">
  <h2>Total Purchase Amount: ₹{getTotalAmount()}</h2>
</div>
     
   <div className="payment-method">
    <h3>Choose a Payment Method</h3>
    <div className="payment-options">
        <label>
            <input type="radio" name='payment' value="cod" defaultChecked />
            Cash on Delivery (COD)
        </label>
        <label>
            <input type="radio" name="payment" value="card"  />
            Credit/Debit Card
        </label>
        <label>
            <input type="radio" name="payment" value="upi" />
            UPI (Google Pay/PhonePe/Paytm)
        </label>
        <label>
            <input type="radio" name='payment' value="netbanking" />
            Net Banking
        </label>
    </div>
    <button className='checkout-btn' onClick={handleCheckout}>Proceed to Checkout</button>
   </div>

    </div>
    </div>
   
  )
}

export default CartItem
