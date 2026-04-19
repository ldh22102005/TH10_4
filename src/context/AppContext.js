import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [cartItems, setCartItems] = useState([]); // Thêm giỏ hàng

  // Hàm Yêu thích
  const toggleFavorite = (product) => {
    setFavoriteItems((prev) => {
      const isExist = prev.find((item) => item.name === product.name);
      return isExist ? prev.filter((item) => item.name !== product.name) : [product, ...prev];
    });
  };

  // Hàm Thêm vào giỏ hàng
  const addToCart = (product, quantity) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item.name === product.name);
      if (isExist) {
        // Nếu món đó có rồi thì tăng số lượng lên
        return prev.map((item) =>
          item.name === product.name ? { ...item, qty: item.qty + quantity } : item
        );
      }
      // Nếu chưa có thì thêm mới vào mảng
      return [...prev, { ...product, qty: quantity }];
    });
    alert("Đã thêm vào giỏ hàng!"); 
  };

  return (
    <AppContext.Provider value={{ favoriteItems, toggleFavorite, cartItems, addToCart }}>
      {children}
    </AppContext.Provider>
  );
};