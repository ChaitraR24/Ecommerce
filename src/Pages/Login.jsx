
import React, { useState, useContext } from 'react';
import '../Pages/CSS/Login.css';
import { useNavigate } from 'react-router-dom';
import { Context } from '../Context/Context';
import Cookies from 'js-cookie';


const Login = () => {
  const [formData, setformData] = useState({
    email: '',
    password: '',
    role: 'user', 
  });

  const navigate = useNavigate();
  const { setCartItems, login } = useContext(Context);

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      //  Login and get the token
      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await response.json();
      console.log("Login response:", data); 

      if (data.success) {
        alert("Login Successfully ✅");
        
        
        // It saves the token you receive from the server to localStorage.
        // localStorage.setItem('auth-token', data.token);
        Cookies.set('auth-token', data.token, { expires: 1 }); // expires in 1 day

        login(); // Call context login

        if (data.role === "admin") {
          navigate("/adminpage");
        } else {
         
       

          // Now that the token is saved, fetch the cart
// const token = localStorage.getItem('auth-token'); 
const token = Cookies.get('auth-token');

if (!token) {
  console.error("No auth token found!");
  return;
}

const cartResponse = await fetch("http://localhost:4000/getcart", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "auth-token": token, 
  },
});

const cartData = await cartResponse.json();
setCartItems(cartData || {});

          navigate("/");
        }
      } else {
        alert(data.errors || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }

    setformData({
      email: "",
      password: "",
      role: "user",
    });
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter Your Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <select className='loginrole' name="role" value={formData.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Login</button>

        <p className="signup-text">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign up</span>
        </p>
      </form>
    </div>
  );
};

export default Login;