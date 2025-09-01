import React, { createContext, useEffect, useState } from "react";
import Cookies from 'js-cookie';

export const Context = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index <= 300; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ContextProvider = (props) => {
  const [all_product, setAll_Product] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fetch products on component mount
  useEffect(() => {
    fetch("http://localhost:4000/allproducts")
      .then((response) => response.json())
      .then((data) => setAll_Product(data));
  }, []);

  // Fetch cart on login status change
  useEffect(() => {
    if (isLoggedIn) {
      const token = Cookies.get('auth-token');
      if (!token) return;
      console.log("Token used for cart fetch:", token); 

      fetch("http://localhost:4000/getcart", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token
        }
      })
      .then((response) => response.json())
      .then((data) => setCartItems(data))
      .catch((err) => console.error("Error fetching cart:", err));
    } else {
      setCartItems({}); 
    }
  }, [isLoggedIn]);

  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));

    if (isLoggedIn) { 
      const token = Cookies.get('auth-token'); 
      console.log("Token used for addToCart:", token); 

      fetch('http://localhost:4000/addtocart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token 
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));

    if (isLoggedIn) { 
      const token = Cookies.get('auth-token'); 
      console.log("Token used for removeFromCart:", token); 

      fetch('http://localhost:4000/removefromcart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
    }
  };

  const login = () => {
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    Cookies.remove('auth-token'); // remove cookie on logout
  };

  const contextValue = {
    all_product,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    isLoggedIn,
    login,
    logout,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
