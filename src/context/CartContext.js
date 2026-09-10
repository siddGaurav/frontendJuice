import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
    const Dburl = process.env.REACT_APP_DBURL

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();
  const [cartItems, setItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);


  const fetchCart = async () => {
    try {
      const response = await fetch(`${Dburl}cart/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const cartLoad = await response.json();

      if (cartLoad.success) {
        setItems(cartLoad.data || []);
        setTotalAmount(cartLoad.totalAmount || 0);
      }

      // return cartLoad.data;
    } catch (err) {
      console.error("Cart fetch error:", err);
    }
  };

  // 🔥 ADD TO CART (NEW)
 const addToCart = async (product, qty = 1) => {
  try {

    const res = await fetch(`${Dburl}cart/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: new URLSearchParams({
        product_id: product.id,
        product_qty: qty
      })
    });

    const data = await res.json();
    console.log(data)
    if(data.message === "Invalid or expired token"){
      navigate('/login'); 
      console.log("product")
    }
   


    if (data.success || data.status === "success") {

      // 🔥 IMPORTANT: backend से fresh data लो
      fetchCart();  // ✅ यही missing था

    }
    return data;

  } catch (err) {
    console.error("Add to cart error:", err);
  }
};

  useEffect(() => {
    if (localStorage.getItem("token")) {
      fetchCart();
    }
  }, []);

  const getCartTotal = () => totalAmount;

  const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.product_qty, 0);
  };

  const clearCart = () => {
    setItems([]);
    setTotalAmount(0);
  };

  const value = {
    cartItems,
    totalAmount,
    fetchCart,
    addToCart, // ✅ added
    getCartItemCount,
    getCartTotal,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};