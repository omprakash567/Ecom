// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./Order.css";

// function Order() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const product = location.state?.product;

//   const [name, setName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [address, setAddress] = useState("");

//   if (!product) {
//     return (
//       <div className="no-product">
//         <h2>No Product Selected</h2>
//         <button className="shop-btn" onClick={() => navigate("/Shop")}>
//           Go to Shop
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="order-container">
//       <h1>Order Page</h1>
      
//       <div className="product-summary">
//         <img src={product.image} alt={product.name} className="order-img" />
//         <h2>{product.name}</h2>
//         <h3>Price: ₹{product.discount}</h3>
//       </div>

//       <form
//         className="order-form"
//         onSubmit={(e) => {
//           e.preventDefault();
//           alert("Order Placed Successfully!");
//           navigate("/Shop");
//         }}>
//         <input type="text" placeholder="Enter Name" value={name}
//           onChange={(e) => setName(e.target.value)}
//           required />
//         <input  type="text"
//           placeholder="Enter Phone"
//           value={phone}
//           onChange={(e) => setPhone(e.target.value)}
//           required  />
//         <input type="text"  placeholder="Enter Address" value={address}
//           onChange={(e) => setAddress(e.target.value)}
//           required  />
//         <button type="submit" className="order-btn">
//           Place Order
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Order;

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Order.css";

function Order() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // If product is missing
  if (!product) {
    return (
      <div className="no-product">
        <h2>No Product Selected</h2>
        <button className="shop-btn" onClick={() => navigate("/Shop")}>
          Go to Shop
        </button>
      </div>
    );
  }

  // Fix image formats
  const getImage = () =>
    product.image ||
    product.image?.url ||
    product.image?.secure_url ||
    product.image?.[0] ||
    "";

  return (
    <div className="order-container">
      <h1>Order Page</h1>

      <div className="product-summary">
        <img src={getImage()} alt={product.productname} className="order-img" />

        <h2>{product.productname}</h2>

        <h3>
          Price: ₹{product.pricediscounted || product.price}
        </h3>
      </div>

      <form
        className="order-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Order Placed Successfully!");
          navigate("/Shop");
        }}
      >
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button type="submit" className="order-btn">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Order;