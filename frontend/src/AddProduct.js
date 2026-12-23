// import React, { useState } from "react";
// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";
// import "./AddProduct.css";
// import axios from "axios"; 
// const AddProduct = () => {
//   const [Product, setProduct] = useState({
//     name: sessionStorage.getItem("name") || "",
//     category: sessionStorage.getItem("category") || "",
//     price: sessionStorage.getItem("price") || "",
//     discountPrice: sessionStorage.getItem("discountPrice") || "",
//     offerPercentage: sessionStorage.getItem("offerPercentage") || "",
//     ratings: sessionStorage.getItem("ratings") || "",
//     ratingUser: sessionStorage.getItem("ratingUser") || "",
//     image: sessionStorage.getItem("image") || "",
//     description: sessionStorage.getItem("description") || "",
//     stock: sessionStorage.getItem("stock") || "",
//   });
//   const handleChange = (e) => {
//     setProduct({ ...Product, [e.target.name]: e.target.value });
//     sessionStorage.setItem(e.target.name, e.target.value);
//   };
//   const handleSubmit=()=>{
//     axios.post('http://localhost:5000/addProducts',Product)
//   }
//   return (
//     <>
//       <div className="textField">
//         <TextField onChange={handleChange} value={Product.name} name="name" label="Product Name" />
//         <TextField onChange={handleChange} value={Product.category} name="category" label="Category" />
//         <TextField onChange={handleChange} value={Product.price} name="price" label="Price" />
//         <TextField onChange={handleChange} value={Product.discountPrice} name="discountPrice" label="DiscountedPrice" />
//         <TextField onChange={handleChange} value={Product.offerPercentage} name="offerPercentage" label="OfferPercentage" />
//       </div>
//       <div className="textField">
//         <TextField onChange={handleChange} value={Product.ratings} name="ratings" label="Ratings" />
//         <TextField onChange={handleChange} value={Product.ratingUser} name="ratingUser" label="RatingUsers" />
//         <TextField onChange={handleChange} value={Product.image} name="image" label="Image" />
//         <TextField onChange={handleChange} value={Product.description} name="description" label="Description" />
//         <TextField onChange={handleChange} value={Product.stock} name="stock" label="Stock" />
//       </div>
//       <div className="buttonTextField">
//         <Button variant="contained" onClick={handleSubmit}>ADD Product</Button>
//       </div>
//     </>
//   );
// };

// export default AddProduct;


import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./AddProduct.css";
import axios from "axios";

const AddProduct = () => {

  const [Product, setProduct] = useState({
    name: sessionStorage.getItem("name") || "",
    category: sessionStorage.getItem("category") || "",
    price: sessionStorage.getItem("price") || "",
    discountPrice: sessionStorage.getItem("discountPrice") || "",
    offerPercentage: sessionStorage.getItem("offerPercentage") || "",
    ratings: sessionStorage.getItem("ratings") || "",
    ratingUser: sessionStorage.getItem("ratingUser") || "",
    image: sessionStorage.getItem("image") || "",
    description: sessionStorage.getItem("description") || "",
    stock: sessionStorage.getItem("stock") || "",
  });

  const handleChange = (e) => {
    setProduct({ ...Product, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/addProducts",
        {
          ...Product,
          price: Number(Product.price),
          discountPrice: Number(Product.discountPrice),
          offerPercentage: Number(Product.offerPercentage),
          ratings: Number(Product.ratings),
          ratingUser: Number(Product.ratingUser),
          stock: Number(Product.stock)
        }
      );

      if (response.data.success) {
        alert("Product Added Successfully!");

        setProduct({
          name: "",
          category: "",
          price: "",
          discountPrice: "",
          offerPercentage: "",
          ratings: "",
          ratingUser: "",
          image: "",
          description: "",
          stock: ""
        });

        sessionStorage.clear();
      }

    } catch (error) {
      console.log(error);
      alert("Product Not Added!");
    }
  };

  return (
    <>
      <div className="textField">

        <TextField onChange={handleChange} value={Product.name}
          name="name" label="Product Name" />

        <TextField onChange={handleChange} value={Product.category}
          name="category" label="Category" />

        <TextField onChange={handleChange} value={Product.price}
          name="price" label="Price" />

        <TextField onChange={handleChange} value={Product.discountPrice}
          name="discountPrice" label="DiscountedPrice" />

        <TextField onChange={handleChange} value={Product.offerPercentage}
          name="offerPercentage" label="OfferPercentage" />

      </div>

      <div className="textField">

        <TextField onChange={handleChange} value={Product.ratings}
          name="ratings" label="Ratings" />

        <TextField onChange={handleChange} value={Product.ratingUser}
          name="ratingUser" label="RatingUsers" />

        <TextField onChange={handleChange} value={Product.image}
          name="image" label="Image" />

        <TextField onChange={handleChange} value={Product.description}
          name="description" label="Description" />

        <TextField onChange={handleChange} value={Product.stock}
          name="stock" label="Stock" />

      </div>

      <div className="buttonTextField">
        <Button variant="contained" onClick={handleSubmit}>
          ADD Product
        </Button>
      </div>
    </>
  );
};

export default AddProduct;
