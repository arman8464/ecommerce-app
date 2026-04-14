import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axiosInstance';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load cart from backend if logged in, else use local storage roughly
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        try {
          const { data } = await api.get('/cart');
          // Map DB items to frontend format: data gives us { id, qty, Product: {...} }
          const mappedItems = data.map(item => ({
            id: item.Product.id,
            cartItemId: item.id,
            name: item.Product.name,
            image: item.Product.image,
            price: item.Product.price,
            qty: item.qty,
            countInStock: item.Product.countInStock
          }));
          setCartItems(mappedItems);
        } catch (error) {
          console.error('Failed to fetch cart');
        }
      } else {
        const localCart = JSON.parse(localStorage.getItem('cartItems')) || [];
        setCartItems(localCart);
      }
      setLoading(false);
    };

    if (user !== undefined) {
      loadCart();
    }
  }, [user]);

  useEffect(() => {
    if (!user && !loading) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, user, loading]);

  const addToCart = async (product, qty) => {
    if (user) {
      await api.post('/cart', { productId: product.id, qty });
      // Refresh cart
      const { data } = await api.get('/cart');
      const mappedItems = data.map(item => ({
        id: item.Product.id,
        cartItemId: item.id,
        name: item.Product.name,
        image: item.Product.image,
        price: item.Product.price,
        qty: item.qty,
        countInStock: item.Product.countInStock
      }));
      setCartItems(mappedItems);
    } else {
      const itemExists = cartItems.find((x) => x.id === product.id);
      if (itemExists) {
        setCartItems(cartItems.map((x) => x.id === product.id ? { ...x, qty: x.qty + qty } : x));
      } else {
        setCartItems([...cartItems, { ...product, qty }]);
      }
    }
  };

  const removeFromCart = async (id, cartItemId) => {
    if (user && cartItemId) {
      await api.delete(`/cart/${cartItemId}`);
      setCartItems(cartItems.filter((x) => x.id !== id));
    } else {
      setCartItems(cartItems.filter((x) => x.id !== id));
    }
  };
  
  const updateQty = async (id, cartItemId, newQty) => {
    if (user && cartItemId) {
      await api.put(`/cart/${cartItemId}`, { qty: newQty });
      setCartItems(cartItems.map((x) => x.id === id ? { ...x, qty: newQty } : x));
    } else {
      setCartItems(cartItems.map((x) => x.id === id ? { ...x, qty: newQty } : x));
    }
  }

  const clearCart = async () => {
    if (user) {
      await api.delete('/cart');
    }
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, loading }}>
      {children}
    </CartContext.Provider>
  );
};
