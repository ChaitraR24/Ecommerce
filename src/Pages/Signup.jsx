import React, { useState } from 'react'
import './CSS/Signup.css'
import { useNavigate } from 'react-router-dom';


const Signup = () => {

    const [formData, setFormData] = useState({
        name:'',
        email:'',
        password:''
    })

      const navigate = useNavigate();
      const [error, setError] = useState('');

    const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setError('');
        
         try {
      const response = await fetch("http://localhost:4000/signup", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          password: formData.password
        }),
      });

    const data = await response.json();

    if(data.success){
        alert("Account Created Successfully 🎉");
        setFormData({name:'',email:'',password:''});

        localStorage.setItem("token",data.token);

        navigate("/login");
    } else{
        setError(data.error || "Signup failed ❌");
    }
    }
    catch(err){
        console.error(err);
        setError("Server error ❌");
    }

    };
  return (
    <div className='signup-container'>
    <form className='signup-form' onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        <input type="text" name="name" placeholder='Enter Your Name' value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder='Enter your Email' value={formData.email} onChange={handleChange} required />
        <input type="password" name='password' placeholder='Enter Your Password' value={formData.password} onChange={handleChange} required />
        <button type='submit'>Sign Up</button>
        <p className="signup-error">{error}</p>
        </form>      
    </div>
  )
}

export default Signup;
