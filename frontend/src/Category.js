
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Category.css";

function Category() {

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const getProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);
  const categories = [
    "All",
    ...new Set(products.map((item) => item.category).filter(Boolean))
  ];
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div className="category-page">

      <h1>Shop By Category</h1>

      <div className="category-buttons">
        {categories.map((category, index) => (
          <button type={index}
          onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "active" : ""}>
            {category}
          </button>
        ))}
      </div>
      <div className="category-products">
        {filteredProducts.map((item) => (
          <div className="category-card" key={item._id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <del>₹{item.price}</del>
            <h3>₹{item.discountPrice}</h3>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Category;
