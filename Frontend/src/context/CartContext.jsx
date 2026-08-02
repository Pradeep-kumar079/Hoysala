/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";
import axios from "axios";
import { API_URL } from "../config";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem("hoysala_cart");
    return localData ? JSON.parse(localData) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem("hoysala_user");
    return localUser ? JSON.parse(localUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("hoysala_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("hoysala_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("hoysala_user");
    }
  }, [user]);

  /* GOOGLE LOGIN */
  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      const userProfile = {
        name: loggedUser.displayName,
        email: loggedUser.email,
        image: loggedUser.photoURL,
        googleId: loggedUser.uid,
      };

      setUser(userProfile);

      /* SAVE USER TO DATABASE */
      await axios.post(`${API_URL}/api/save-user`, userProfile);
      console.log("User saved to MongoDB");
      return userProfile;
    } catch (error) {
      console.error("Google login failed:", error);
      throw error;
    }
  };

  /* LOGOUT */
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const addToCart = (product, quantity, customization = {}) => {
    setCart((prevCart) => {
      // Create a unique identifier based on product ID and customization values
      const customizationKey = Object.values(customization).join("-");
      const cartItemId = `${product._id}-${customizationKey}`;

      const existingIndex = prevCart.findIndex((item) => item.cartItemId === cartItemId);

      if (existingIndex > -1) {
        // Item exists, update quantity
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        // Item is new
        return [
          ...prevCart,
          {
            cartItemId,
            _id: product._id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity,
            customization
          }
        ];
      }
    });
    // Open cart drawer immediately upon adding an item
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Helper values
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        user,
        loginWithGoogle,
        logout,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleCart,
        closeCart,
        cartItemCount,
        cartSubtotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
