import React, { useState,useContext } from "react";
import './Navbar.css'
import { BsCart3 } from "react-icons/bs";
import { Context } from '../../Context/Context';
import { Link } from "react-router-dom";

const Navbar = () => {

      const [menu,setMenu] = useState("home")
        const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      const { cartItems,isLoggedIn,logout } = useContext(Context);
        // const navigate = useNavigate();
      const totalItems = isLoggedIn && cartItems ? Object.values(cartItems).reduce((acc, qty) => acc + qty, 0) : 0;



     const handleLogout = () =>{
        logout();
        // navigate('/')
     };
      


    return(
        <div className="navbar">
            <div className="nav-logo">
                <h2>ElectroMart</h2>
            </div>
   
        <div className="hamburger" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} > ☰ </div>


            <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
                <li onClick={() =>{setMenu("home")} }><Link style={{textDecoration:'none', color:'white'}} to='/'>Home</Link>{menu==="home"?<hr/>:<></>}</li>
                <li onClick={() =>{setMenu("phones")}}><Link style={{textDecoration:'none', color:'white'}}  to='/phones'>Phone</Link>{menu==="phones"?<hr/>:<></>}</li>
                <li onClick={() =>{setMenu("laptops")}}><Link style={{textDecoration:'none', color:'white'}}  to='/laptops'>Laptop</Link>{menu==="laptops"?<hr/>:<></>}</li>
                <li onClick={() =>{setMenu("earphones")}}><Link style={{textDecoration:'none', color:'white'}} to='/earphones'>Earphone</Link>{menu==="earphones"?<hr/>:<></>}</li>
                <li onClick={() =>{setMenu("appliances")}}><Link style={{textDecoration:'none', color:'white'}} to='/appliances'>Appliances</Link>{menu==="appliances"?<hr/>:<></>}</li>
                
                 </ul>

       <div className="nav-login-cart">
       {isLoggedIn ? (
                    <button onClick={handleLogout}>Logout</button>
                ) : (
                    <Link to='/login'><button>Login</button></Link>
                )}
        {/* <Link to='/login'><button>Login</button></Link> */}
          {isLoggedIn && (
       <Link to='/cart'><BsCart3  size={30} color="white"/>
        <div className="nav-cart-count">{totalItems}</div>
        </Link> 
          )}
        </div>         

        </div>
    );

};


export default Navbar






// import React, { useState, useContext } from "react";
// import './Navbar.css'
// import { BsCart3 } from "react-icons/bs";
// import { Context } from '../../Context/Context';
// import { Link, useNavigate } from "react-router-dom"; // Import useNavigate

// const Navbar = () => {

//     const [menu, setMenu] = useState("home");
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//     const { cartItems, isLoggedIn, userRole, logout } = useContext(Context); // Add userRole
//     const navigate = useNavigate();
//     const totalItems = isLoggedIn && cartItems ? Object.values(cartItems).reduce((acc, qty) => acc + qty, 0) : 0;

//     const handleLogout = () => {
//         logout();
//         navigate('/'); // Redirect to homepage on logout
//     };

//     return (
//         <div className="navbar">
//             <div className="nav-logo">
//                 <h2>ElectroMart</h2>
//             </div>
//    
//         <div className="hamburger" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}> ☰ </div>

//             <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
//                 <li onClick={() => { setMenu("home") }}><Link style={{ textDecoration: 'none', color: 'white' }} to='/'>Home</Link>{menu === "home" ? <hr /> : <></>}</li>
//                 <li onClick={() => { setMenu("phones") }}><Link style={{ textDecoration: 'none', color: 'white' }} to='/phones'>Phone</Link>{menu === "phones" ? <hr /> : <></>}</li>
//                 <li onClick={() => { setMenu("laptops") }}><Link style={{ textDecoration: 'none', color: 'white' }} to='/laptops'>Laptop</Link>{menu === "laptops" ? <hr /> : <></>}</li>
//                 <li onClick={() => { setMenu("earphones") }}><Link style={{ textDecoration: 'none', color: 'white' }} to='/earphones'>Earphone</Link>{menu === "earphones" ? <hr /> : <></>}</li>
//                 <li onClick={() => { setMenu("appliances") }}><Link style={{ textDecoration: 'none', color: 'white' }} to='/appliances'>Appliances</Link>{menu === "appliances" ? <hr /> : <></>}</li>
//             </ul>

//         <div className="nav-login-cart">
//             {isLoggedIn ? (
//                 <>
//                     {/* Show Admin Panel button if user is an admin */}
//                     {userRole === 'admin' && (
//                         <Link to="/admin">
//                             <button>Admin Panel</button>
//                         </Link>
//                     )}
//                     {/* Show Cart icon for regular users */}
//                     {userRole === 'user' && (
//                         <Link to='/cart'>
//                             <BsCart3 size={30} color="white" />
//                             <div className="nav-cart-count">{totalItems}</div>
//                         </Link>
//                     )}
//                     <button onClick={handleLogout}>Logout</button>
//                 </>
//             ) : (
//                 // Show Login button if not logged in
//                 <Link to='/login'><button>Login</button></Link>
//             )}
//         </div>
//     </div>
//     );
// };

// export default Navbar;