import React from 'react'
import { useNavigate } from "react-router-dom";
import './AdminPage.css'

const AdminPage = () => {
    const navigate = useNavigate();
  return (
    <div className='adminpage'>

        <h1 className="admin-title">Admin Dashboard</h1>
      <p className="admin-subtitle">Welcome back, manage your store easily 🚀</p>

      <div className="card-grid">
        {/* Add Product */}
        <div className="card" onClick={() => navigate("/adminpage/addproducts")}>
          <h2>➕ Add Product</h2>
          <p>Create a new product and add it to your store.</p>
        </div>

        {/* View Products */}
        <div className="card" onClick={() => navigate("/adminpage/viewproducts")}>
          <h2>👀 View Products</h2>
          <p>Browse all products in your store and manage them.</p>
        </div>

        {/* Edit Product */}
        <div className="card" onClick={() => navigate("/adminpage/editproducts")}>
          <h2>📝 Edit Product</h2>
          <p>Select a product to update its details.</p>
        </div>

        {/* Delete Product */}
        <div className="card" onClick={() => navigate("/adminpage/allproducts")}>
          <h2>🗑️ Delete Product</h2>
          <p>Remove a product permanently from the store.</p>
        </div>
      </div>

      
    </div>
  )
}

export default AdminPage
