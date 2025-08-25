import React, { useCallback, useEffect, useState } from "react";
import "./App.css";
import UserContext from "./context/UserContext";
import { ToastContainer, toast } from "react-toastify";
import Navbar from "./Component/Navbar/Navbar";
import Routing from "./Component/Routing/Routing";
import { getJwt, getUser } from "./Services/userService";
import setAuthToken from "./utils/setAuthToken"; // Import the utility
import {
  addToCartApi,
  decreaseProductAPI,
  getCartAPI,
  increaseProductAPI,
  removeFromCartAPI,
} from "./Services/cartServices";
import "react-toastify/dist/ReactToastify.css";
import CartContext from "./context/CartContext";

const App = () => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  // App.jsx or index.js
  const token = getJwt(); // from localStorage
  if (token) setAuthToken(token); // sets x-auth-token in headers

  // useEffect(() => {
  //   const token = getJwt(); // Retrieve token from localStorage
  //   if (token) {
  //     setAuthToken(token); // Set token in the API client headers
  //   }
  // }, []);

  useEffect(() => {
    try {
      let jwtUser = getUser();
      if (Date.now() >= jwtUser.exp * 1000) {
        localStorage.removeItem("token");
        location.reload();
      } else {
        setUser(jwtUser);
      }
    } catch (error) {}
  }, []);

  const addToCart = useCallback(
    (product, quantity) => {
      let updatedCart = [...cart];
      let productIndex = updatedCart.findIndex(
        (item) => item.product._id === product._id
      );

      if (productIndex === -1) {
        updatedCart.push({ product: product, quantity: quantity });
      } else {
        updatedCart[productIndex].quantity += quantity;
      }

      setCart(updatedCart);

      addToCartApi(product._id, quantity)
        .then((res) => {
          toast.success("Product added successfully");
        })
        .catch((err) => {
          toast.error("Failed to add product");
          setCart(cart); // Revert to previous cart on error
        });
    },
    [cart]
  );
  const removeFromCart = useCallback(
    async (id) => {
      try {
        await removeFromCartAPI(id);

        // Only update UI if the API call succeeds
        const newCart = cart.filter(
          (item) => item.product && item.product._id !== id
        );
        setCart(newCart);
        toast.success("Product removed successfully");
      } catch (err) {
        toast.error("Failed to remove product");
      }
    },
    [cart]
  );

  const updateCart = useCallback(
    (type, id) => {
      let oldCart = [...cart];
      let updatedCart = [...cart];
      let productIndex = updatedCart.findIndex(
        (item) => item.product._id === id
      );

      if (type === "increase") {
        updatedCart[productIndex].quantity += 1;
        setCart(updatedCart);

        increaseProductAPI(id).catch((err) => {
          toast.error("something went wrong");
          setCart(oldCart);
        });
      }
      if (type === "decrease") {
        updatedCart[productIndex].quantity -= 1;
        setCart(updatedCart);

        decreaseProductAPI(id).catch((err) => {
          toast.error("something went wrong");
          setCart(oldCart);
        });
      }
    },
    [cart]
  );

  const getCart = useCallback(async () => {
    try {
      let res = await getCartAPI();
      const validCartItems = res.data.filter((item) => item.product !== null);
      setCart(validCartItems);
    } catch (err) {
      toast.error("Something went wrong while fetching the cart");
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      getCart();
    }
  }, [user]);

  return (
    <UserContext.Provider value={user}>
      <CartContext.Provider
        value={{ cart, addToCart, removeFromCart, updateCart, setCart }}
      >
        <div className="app">
          <Navbar />
          <main>
            <ToastContainer position="bottom-right" />
            <Routing />
          </main>
        </div>
      </CartContext.Provider>
    </UserContext.Provider>
  );
};

export default App;
