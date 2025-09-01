import React, { useState } from 'react'
import './AddProduct.css'
import upload_area from '../Assets/uploadimg.png'

const AddProduct = () => {
     
    const [image,setImage] = useState(false);
    const [productDetails,setProductDetails] = useState({
        name:"",
        image:"",
        category:"phone",
        new_price:"",
        old_price:"",
        short_description:"",
       features:""
    })

    const imageHandler = (e) =>{
        setImage(e.target.files[0])
    }

    const changeHandler = (e) =>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }

    const Add_Product = async ()=>{
        console.log(productDetails);
        let responseData;
        let product = {...productDetails};

        let formData = new FormData();
        formData.append('image',image);

        await fetch('http://localhost:4000/upload',{
            method:'POST',
            headers:{
                Accept:'application/json',
            },
            body:formData,
        }).then((resp) => resp.json()).then((data)=>{responseData=data})

        if(responseData.success)
        {
            product.image = responseData.img_url;
            product.new_price = Number(product.new_price);
            product.old_price = Number(product.old_price);
            product.features = product.features.split(',').map((feature) => feature.trim());
             console.log(product);


// save to db
       await fetch('http://localhost:4000/addproduct', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    })
      .then((resp) => resp.json())
      .then((data) => {
       if(data.success) {
           alert("Product Added Successfully ✅")

 setProductDetails({
  name: "",
  image: "",
  category: "phone",
  new_price: "",
  old_price: "",
  short_description: "",
  features: ""
});
setImage(false);
       }
       else{
         alert("Failed to add product ❌");
       }
           
      });


        }
    }



  return (
    <div className='add-product'>
        <div className="addproduct-itemfield">
            <p>Product title</p>
            <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Product Name' />
        </div>
      <div className="addproduct-price">
        <div className="addproduct-itemfield">
            <p>Price</p>
            <input value={productDetails.old_price} onChange={changeHandler} type="number" name="old_price" placeholder='Type the old price' id="" />
        </div>
        <div className="addproduct-itemfield">
            <p>New Price</p>
            <input value={productDetails.new_price} onChange={changeHandler} type="number" name="new_price" placeholder='Type the  new price' id="" />
        </div>
        <div className="addproduct-itemfield">
            <p>Product Category</p>
            <select value={productDetails.category} onChange={changeHandler} name="category" className='add-product-selector'>
                <option value="phone">Phone</option>
                <option value="laptop">Laptop</option>
                <option value="earphone">Earphones</option>
                <option value="appliances">Appliances</option>
            </select>
        </div>
        <div className="addproduct-itemfield">
            <p>Product Short Description</p>
            <input type="text" value={productDetails.short_description} onChange={changeHandler} name="short_description" placeholder='Type the description here' />
        </div>
        <div className="addproduct-itemfield">
            <p>Feature</p>
            <input type="text" name="features"  value={productDetails.features} onChange={changeHandler} placeholder='Type the feature here' />
        </div>
        <div className="addproduct-itemfield">
            <label htmlFor="">
                <img src={image?URL.createObjectURL(image):upload_area} alt="" style={{height:'30px'}} />
            </label>
            <input onChange={imageHandler} type="file" name='image' id='file-input'  />
        </div>
        <button  onClick={()=>{Add_Product()}} className='addproduct-btn'>ADD PRODUCT</button>
      </div>
    </div>
  ) 
}

export default AddProduct
