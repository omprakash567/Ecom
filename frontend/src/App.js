// import React, { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import axios from "axios";
// import Header from "./Header";
// import Home from "./Home";
// import Shop from "./Shop";
// import Category from "./Category";
// import AddProduct from "./AddProduct";
// import Login from "./Login";
// import Search from"./Search";
// import "./App.css";
// import Wishlist from"./Wishlist";
// import Order from "./Order";
// import  Likes from"./Likes";

// function App() {
//   const [products, setProducts] = useState([]);
//   // const [wishlist, setWishlist] = useState([]);
// // const [cart, setCart] = useState([]);

//   // Get products from MongoDB
//   const getProducts = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/products");
//       setProducts(res.data);
//     } catch (error) {
//       console.log("Error fetching products:", error);
//     }
//   };

//   useEffect(() => {
//     getProducts();
//   }, []);
//   return (
//     <div>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route
//           path="/shop"
//           element={<Shop products={products} />}
//         />

//         <Route
//           path="/Category"
//           element={<Category />}
//         />

//         <Route
//           path="/add-Product"
//           element={<AddProduct getProducts={getProducts} />}
//         />

//         <Route path="/login" element={<Login />} />
//         <Route path="/search" element={<Search />} />
//        <Route path="/wishlist"element={<Wishlist />}/>
//        <Route path="/order" element={<Order />} />

//       </Routes>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Home from "./Home";
import Shop from "./Shop";
import Category from "./Category";
import AddProduct from "./AddProduct";
import Login from "./Login";
import Search from "./Search";
import "./App.css";
import Wishlist from "./Wishlist";
import Order from "./Order";
import Likes from "./Likes";
import Cart from"./Cart";

// function App() {
//   const [products, setProducts] = useState([]);

//   const getProducts = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/products");
//       setProducts(res.data);
//     } catch (error) {
//       console.log("Error fetching products:", error);
//     }
//   };

//   useEffect(() => {
//     getProducts();
//   }, []);

//   return (
//     <div>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route path="/shop" element={<Shop products={products} />} />

//         <Route path="/category" element={<Category />} />

//         <Route path="/add-product" element={<AddProduct getProducts={getProducts} />} />

//         <Route path="/login" element={<Login />} />

//         <Route path="/search" element={<Search />} />

//         <Route path="/wishlist" element={<Wishlist />} />

//         <Route path="/order" element={<Order />} />

//         {/* ⭐ FIX ADDED HERE */}
//         <Route path="/likes" element={<Likes />} />
//       </Routes>
//     </div>
//   );
// }
function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const getProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <Header cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop products={products} addToCart={addToCart} />} />

        <Route path="/order" element={<Order cart={cart} />} />

        <Route path="/category" element={<Category />} />
        <Route path="/add-product" element={<AddProduct getProducts={getProducts} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<Search />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/likes" element={<Likes />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
