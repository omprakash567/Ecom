// import { useEffect, useState } from "react";
// import { getCartItems, CART_UPDATED_EVENT } from "./likesUtils";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const syncCart = () => setCartItems(getCartItems());

//     // Load cart initially
//     syncCart();

//     // Listen for cart updates
//     window.addEventListener(CART_UPDATED_EVENT, syncCart);
//     window.addEventListener("storage", syncCart);

//     return () => {
//       window.removeEventListener(CART_UPDATED_EVENT, syncCart);
//       window.removeEventListener("storage", syncCart);
//     };
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Your Cart</h2>

//       {cartItems.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         cartItems.map((item) => (
//           <div key={item._id} style={{ marginBottom: "20px" }}>
//             <h3>{item.productname}</h3>
//             <p>₹{item.pricediscounted || item.price}</p>
//             <p>Quantity: {item.quantity}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Cart;


// import { useEffect, useState } from "react";
// import { getCartItems, CART_UPDATED_EVENT } from "./likesUtils";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const syncCart = () => setCartItems(getCartItems());

//     syncCart();

//     window.addEventListener(CART_UPDATED_EVENT, syncCart);
//     window.addEventListener("storage", syncCart);

//     return () => {
//       window.removeEventListener(CART_UPDATED_EVENT, syncCart);
//       window.removeEventListener("storage", syncCart);
//     };
//   }, []);

//   const getImage = (item) => {
//     return (
//       item.image ||
//       item.image?.url ||
//       item.image?.secure_url ||
//       item.image?.[0] ||
//       ""
//     );
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Your Cart</h2>

//       {cartItems.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         cartItems.map((item) => (
//           <div key={item._id} style={{ marginBottom: "20px" }}>
//             <img
//               src={getImage(item)}
//               alt={item.productname}
//               style={{
//                 width: "120px",
//                 height: "120px",
//                 objectFit: "contain",
//                 background: "#f8f8f8",
//                 borderRadius: "8px"
//               }}
//             />

//             <h3>{item.productname}</h3>
//             <p>₹{item.pricediscounted || item.price}</p>
//             <p>Quantity: {item.quantity}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Cart;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getCartItems, CART_UPDATED_EVENT } from "./likesUtils";
// import"./Order.css"

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const syncCart = () => setCartItems(getCartItems());
//     syncCart();

//     window.addEventListener(CART_UPDATED_EVENT, syncCart);
//     window.addEventListener("storage", syncCart);

//     return () => {
//       window.removeEventListener(CART_UPDATED_EVENT, syncCart);
//       window.removeEventListener("storage", syncCart);
//     };
//   }, []);

//   const getImage = (item) => {
//     return (
//       item.image ||
//       item.image?.url ||
//       item.image?.secure_url ||
//       item.image?.[0] ||
//       ""
//     );
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Your Cart</h2>

//       {cartItems.length === 0 ? (
//         <p>No items in cart</p>
//       ) : (
//         cartItems.map((item) => (
//           <div key={item._id} style={{ marginBottom: "20px" }}>
            
//             <img
//               src={getImage(item)}
//               alt={item.productname}
//               style={{
//                 width: "120px",
//                 height: "120px",
//                 objectFit: "contain",
//                 background: "#f8f8f8",
//                 borderRadius: "8px"
//               }}
//             />

//             <h3>{item.productname}</h3>
//             <p>₹{item.pricediscounted || item.price}</p>
//             <p>Quantity: {item.quantity}</p>

//             {/* ⭐ ORDER NOW FOR THIS PRODUCT */}
//             <button
//               onClick={() =>
//                 navigate("/order", { state: { product: item } })
//               }
//               style={{
//                 marginTop: "10px",
//                 padding: "10px 16px",
//                 backgroundColor: "#1976d2",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "6px",
//                 cursor: "pointer"
//               }}
//             >
//               Order Now
//             </button>

//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Cart;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems, CART_UPDATED_EVENT } from "./likesUtils";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const syncCart = () => setCartItems(getCartItems());
    syncCart();

    window.addEventListener(CART_UPDATED_EVENT, syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const getImage = (item) => {
    return (
      item.image ||
      item.image?.url ||
      item.image?.secure_url ||
      item.image?.[0] ||
      ""
    );
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div className="cart-grid">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">

              <img
                src={getImage(item)}
                alt={item.productname}
                className="cart-img"
              />

              <h3 className="cart-name">{item.productname}</h3>

              <p className="cart-price">
                ₹{item.pricediscounted || item.price}
              </p>

              <p className="cart-qty">Quantity: {item.quantity}</p>

              <button
                className="order-btn"
                onClick={() =>
                  navigate("/order", { state: { product: item } })
                }
              >
                Order Now
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;