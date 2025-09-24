import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { useAuth } from "./auth";

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wait, setWait] = useState(false);
  const [auth] = useAuth();
 const[waitForAdd, setWaitForAdd] = useState(false);

  // Fetch cart items
  const fetchCart = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_HOST_URI}/api/v1/auth/cart`, {
        headers: {
          Authorization: auth.token,
        },
      });
      setCartItems(data.products.reverse());
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  // Check if item is in cart
  const isInCart = (productId) => {
    return cartItems.some((item) => item._id === productId);
  };

  // Add to cart
  const addToCart = async (productId) => {
    try {
      setWaitForAdd(true);
      await axios.put(
        `${import.meta.env.VITE_HOST_URI}/api/v1/product/addtocart/${productId}`,
        {},
        {
          headers: {
            Authorization: auth.token,
          },
        }
      );
      await fetchCart();
      setWaitForAdd(false);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setWaitForAdd(false);
    }
  };

  // Remove from cart
  const removeFromCart = async (productId) => {
    try {
      setWait(true);
      await axios.put(`${import.meta.env.VITE_HOST_URI}/api/v1/product/removetocart/${productId}`, {
        headers: {
          Authorization: auth.token,
        },
      });
      fetchCart();
      setWait(false);
    } catch (error) {
      console.error("Error removing from cart:", error);
    } finally {
      setWait(false);
    }
  };
 // clear cart at once
const clearCart = async ()=>{
  try {
    await axios.put(`${import.meta.env.VITE_HOST_URI}/api/v1/product/clear-cart`, {
      headers: {
        Authorization: auth.token,
      },
    });
    fetchCart();
  } catch (error) {
    console.error("Error removing clearing cart:", error);
  } finally {
    setWait(false);
  }
}

  useEffect(() => {
    if (auth?.token) {
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, [auth?.token]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isInCart,
        fetchCart,
        addToCart,
        removeFromCart,
        clearCart,
        wait,
        waitForAdd
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook
const useCart = () => useContext(CartContext);

export { useCart, CartProvider };
