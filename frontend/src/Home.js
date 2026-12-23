import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/products"
        );

        setProducts(response.data);

      } catch (error) {
        console.log(error);
      }
    };

    getProducts();
  }, []);

  return (
    <div className="home-products">
      {products.map((item) => (
        <div className="home-product-card" key={item._id}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>

        </div>
      ))}

    </div>
  );
};

export default Home;
