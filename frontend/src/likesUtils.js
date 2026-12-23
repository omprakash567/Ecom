export const LIKES_UPDATED_EVENT = "likesUpdatedEvent";
export const CART_UPDATED_EVENT = "cartUpdatedEvent";
export const getLikedProducts = () => {
  return JSON.parse(localStorage.getItem("likedProducts")) || [];
};

export const isProductLiked = (productId) => {
  const liked = getLikedProducts();
  return liked.some((item) => item._id === productId);
};

export const toggleLikedProduct = (product) => {
  let liked = getLikedProducts();

  const exists = liked.some((item) => item._id === product._id);

  if (exists) {
    liked = liked.filter((item) => item._id !== product._id);
  } else {
    liked.push(product);
  }

  localStorage.setItem("likedProducts", JSON.stringify(liked));

  window.dispatchEvent(new Event(LIKES_UPDATED_EVENT));
};

export const getCartItems = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};