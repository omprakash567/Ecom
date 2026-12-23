import React, { useState } from "react";
import "./Search.css";

function Search({ products = [] }) {

  const [searchText, setSearchText] = useState("");

  const filteredProducts = products.filter((item) =>
    item.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="search-page">

      <h1>Search Products</h1>
      <p>Find Your Favourite Products</p>
      <div className="search-box">

        <input type="text"placeholder="Search your products"  value={searchText}
          onChange={(e) => setSearchText(e.target.value)}/>

      </div>
      <div className="search-products">
        {filteredProducts.map((item) => (
          <div className="search-card" key={item._id}>

            <img src={item.image}
              alt={item.name}/>
            <h3>{item.name}</h3>
            <p className="old-price">
              ₹{item.price}
            </p>
            <h2>₹{item.discountPrice}</h2>
            <p className="offer">
              {item.offerPercentage}% OFF
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Search;
