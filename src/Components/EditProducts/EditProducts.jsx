import React, { useEffect, useState } from 'react';
import {  useParams } from 'react-router-dom';
import './EditProduct.css';

const EditProducts = () => {
  const { id } = useParams();
//   const navigate = useNavigate();
  const [preview, setPreview] = useState(null);

  const [product, setProduct] = useState({
    name: "",
    category: "",
    new_price: "",
    old_price: "",
    short_description: "",
    features: "",
    image: ""
  });

  
  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:4000/product/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Error fetching product:", err));
  }, [id]);

 
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file)); 
      setProduct({ ...product, image: file }); 
    }
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
     
      const updateData = {};

      if (product.name) updateData.name = product.name;
      if (product.category) updateData.category = product.category;
      if (product.new_price) updateData.new_price = product.new_price;
      if (product.old_price) updateData.old_price = product.old_price;
      if (product.short_description) updateData.short_description = product.short_description;
      if (product.features) updateData.features = product.features;

      //  new image uploaded  then it use FormData
      if (product.image instanceof File) {
        const formData = new FormData();
        Object.keys(updateData).forEach(key => formData.append(key, updateData[key]));
        formData.append("image", product.image);

        const response = await fetch(`http://localhost:4000/updateproduct/${id}`, {
          method: "PUT",
          body: formData
        });

        const data = await response.json();
        if (data.success) {
          alert("Product updated successfully");
         
        } else {
          alert("Failed to update product");
        }
        return;
      }

      // Else send JSON (no new image)
      const response = await fetch(`http://localhost:4000/updateproduct/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Product updated successfully");
       
      } else {
        alert("Failed to update product");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className='edit-product-container'>
      {!id ? (
        <div className='idselector'>Please select a product ID to edit</div>
      ) : (
        <>
          <h2>Edit Product</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name='name' placeholder='Product Name' value={product.name} onChange={handleChange} />
            <input type="text" name="category" placeholder='Category' value={product.category} onChange={handleChange} />
            <input type="number" name="new_price" placeholder='New Price' value={product.new_price} onChange={handleChange} />
            <input type="number" name="old_price" placeholder='Old Price' value={product.old_price} onChange={handleChange} />
            
            <input type='file' name="image" accept="image/*" onChange={handleImageChange} />
            {preview && <img src={preview} alt="preview" className="image-preview" />}

            <textarea name="short_description" placeholder='Short Description' value={product.short_description} onChange={handleChange}/>
            <textarea name="features" placeholder='Features' value={product.features} onChange={handleChange}/>
            
            <button type='submit'>Update Product</button>
          </form>
        </>
      )}
    </div>
  );
};

export default EditProducts;


