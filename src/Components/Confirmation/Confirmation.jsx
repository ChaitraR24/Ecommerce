import React, { useContext } from "react";
import { Context } from "../../Context/Context";
import { useNavigate } from "react-router-dom";
import "./Confirmation.css";

const Confirmation = () => {
  const { cartItems, all_product } = useContext(Context);
  const navigate = useNavigate();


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

  const totalAmount = getTotalAmount();

  const handlePayment = () => {
    alert("Payment Successful ✅\nThank you for shopping with us!");
    navigate("/"); 
  };

  return (
    <div className="main">
    <div className="confirmation-container">
      <img className="tickmark" src="https://as2.ftcdn.net/v2/jpg/03/06/58/87/500_F_306588739_MMAbQ9FqfqOy1YXYupNmNXPvbabemtTy.jpg" style={{height:"70px"}} alt="" />
      <h2>Order Confirmation</h2>
      <p>Your purchase amount is:</p>
      <h1>₹{totalAmount}</h1>

      <button className="pay-btn" onClick={handlePayment}>
        Click here to Pay
      </button>
    </div>
    </div>
  );
};

export default Confirmation;


