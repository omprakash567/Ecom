// import React, { useState } from "react";
// import "./Header.css";
// import { Link, useNavigate } from 'react-router-dom';
// import { FiSearch, FiUser, FiHeart, FiShoppingBag } from 'react-icons/fi';
// const Header = () => {
//   const [showSearch, setShowSearch] = useState(false);
// //   const [searchText, setSearchText] = useState("");
//   const [liked, setLiked] = useState(false);
//   const navigate = useNavigate(); 

//   return (
//     <>
//       <div className="scroll-container">
//         <marquee>Free shipping. Easy Exchange Available. 500/- Advance Required For Confirmation</marquee>
//       </div>
//       <div className="header-container">
//         <div className="logo">
//           <img height="65px" src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg" alt="Shopping Zone Logo" />
//         </div>
//         <div>
//           <div className="menu">
//             <Link to="/" style={{ color: "white" }}>HOME</Link>
//             <Link to="/Shop" style={{ color: "white" }}>SHOP</Link>
//             <Link to="/Category" style={{ color: "white" }}>CATEGORY</Link>
//           </div>
//         </div>
//         <div className="icons" style={{ display: "flex", alignItems: "center", gap: "18px", color: "white" }}>
//           <button onClick={() => setShowSearch(!showSearch)}>
//             <input type='text'placeholder='search products' ></input>
//             <FiSearch size={22} style={{ minWidth: "22px" }} />
//           </button>
//           <button onClick={() => navigate("/login")}>
//            <Link><FiUser size={22} style={{ minWidth: "22px" }} /> </Link>
//             </button>
//             <button onClick={() => setLiked(!liked)}>
//               <FiHeart size={22} style={{ minWidth: "22px" }} />
//            </button>
//            <button onClick={() => navigate("/cart")}>
//              <FiShoppingBag size={22} style={{ minWidth: "22px" }} />
//            </button>
//           <Link style={{ color: "white", textDecoration: 'none', fontSize: "34px", fontWeight: 900 }} to='/add-Product'>+</Link>
//         </div>
//       </div>
//     </>
//   );
// };
// export default Header;




// // import React, { useState } from "react";
// // import "./Header.css";
// // import { Link, useNavigate } from "react-router-dom";

// // const Header = ({ cartCount = 0 }) => {

// //   const [showSearch, setShowSearch] = useState(false);
// //   const [searchText, setSearchText] = useState("");
// //   const [liked, setLiked] = useState(false);

// //   const navigate = useNavigate();

// //   const searchProduct = (e) => {
// //     e.preventDefault();

// //     if (searchText.trim() !== "") {
// //       navigate(`/Shop?search=${encodeURIComponent(searchText)}`);
// //     }
// //   };

// //   return (
// //     <>
// //       <div className="scroll-container">
// //         <marquee>
// //           Free Shipping. Easy Exchange Available.
// //           200/- Advance Required For Confirmation
// //         </marquee>
// //       </div>

// //       <div className="header-container">

// //         <div className="logo">
// //           <Link to="/">
// //             <img
// //               height="50px"
// //               src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
// //               alt="Shopping Zone"
// //             />
// //           </Link>
// //         </div>

// //         <div className="menu">
// //           <Link to="/">HOME</Link>
// //           <Link to="/Shop">SHOP</Link>
// //           <Link to="/Category">CATEGORY</Link>
// //         </div>

// //         <div className="icons">

// //           {/* Search */}
// //           <button onClick={() => setShowSearch(!showSearch)}>
// //             🔍 Search
// //           </button>

// //           {/* User */}
// //           <button onClick={() => navigate("/login")}>
// //             👤 User
// //           </button>

// //           {/* Wishlist */}
// //           <button onClick={() => setLiked(!liked)}>
// //             {liked ? "❤️" : "♡"} Heart
// //           </button>

// //           {/* Cart */}
// //           <button onClick={() => navigate("/cart")}>
// //             🛍️ Bag ({cartCount})
// //           </button>

// //           {/* Add Product */}
// //           <Link to="/add-Product" className="add-product">
// //             +
// //           </Link>

// //         </div>
// //       </div>

// //       {showSearch && (
// //         <form className="search-box" onSubmit={searchProduct}>
// //           <input
// //             type="text"
// //             placeholder="Search products..."
// //             value={searchText}
// //             onChange={(e) => setSearchText(e.target.value)}
// //           />

// //           <button type="submit">Search</button>
// //         </form>
// //       )}

// //     </>
// //   );
// // };

// // export default Header;



import React, { useState, useEffect } from "react";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiUser, FiHeart, FiShoppingBag } from "react-icons/fi";

import {
  getLikedProducts,
  LIKES_UPDATED_EVENT,
  CART_UPDATED_EVENT,
  getCartItems
} from "./likesUtils";

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);

  // ❤️ Wishlist state
  const [likedItems, setLikedItems] = useState(getLikedProducts());

  // 🛒 Cart state
  const [cartCount, setCartCount] = useState(getCartItems().length);

  const navigate = useNavigate();

  // ❤️ Listen for like updates
  useEffect(() => {
    const syncLikes = () => setLikedItems(getLikedProducts());

    window.addEventListener(LIKES_UPDATED_EVENT, syncLikes);
    window.addEventListener("storage", syncLikes);

    return () => {
      window.removeEventListener(LIKES_UPDATED_EVENT, syncLikes);
      window.removeEventListener("storage", syncLikes);
    };
  }, []);

  // 🛒 Listen for cart updates
  useEffect(() => {
    const syncCart = () => setCartCount(getCartItems().length);

    window.addEventListener(CART_UPDATED_EVENT, syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  return (
    <>
      <div className="scroll-container">
        <marquee>
          Free shipping. Easy Exchange Available. 500/- Advance Required For Confirmation
        </marquee>
      </div>

      <div className="header-container">
        <div className="logo">
                     <Link to="/">
             <img height="50px"
        src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
               alt="Shopping Zone"
             />
           </Link>
        </div>

        <div className="menu">
          <Link to="/" style={{ color: "white" }}>HOME</Link>
          <Link to="/Shop" style={{ color: "white" }}>SHOP</Link>
          <Link to="/Category" style={{ color: "white" }}>CATEGORY</Link>
        </div>

        <div className="icons" style={{ display: "flex", alignItems: "center", gap: "18px", color: "white" }}>
          
          {/* Search */}
          <button onClick={() => setShowSearch(!showSearch)}>
            <input type="text" placeholder="search products" />
            <FiSearch size={22} />
          </button>

          {/* User */}
          <button onClick={() => navigate("/login")}>
            <FiUser size={22} />
          </button>

          {/* ❤️ Wishlist */}
          <button onClick={() => navigate("/likes")}>
            <FiHeart
              size={22}
              color={likedItems.length > 0 ? "#e53935" : "white"}
            />
            <span style={{ marginLeft: "4px", fontSize: "14px" }}>
              {likedItems.length}
            </span>
          </button>

          {/* 🛒 Cart */}
          <button onClick={() => navigate("/cart")}>
            <FiShoppingBag size={22} />
            <span style={{ marginLeft: "4px", fontSize: "14px" }}>
              {cartCount}
            </span>
          </button>

          {/* Add Product */}
          <Link
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "34px",
              fontWeight: 900
            }}
            to="/add-Product"
          >
            +
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;