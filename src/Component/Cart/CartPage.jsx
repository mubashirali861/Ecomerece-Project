import React, { useEffect, useState, useContext, useMemo, memo } from "react";
import "./CartPage.css";
import UserContext from "../../context/UserContext";
import remove from "../../assets/remove.png";
import Table from "../Common/Table";
import QuantityInput from "../SingleProduct/QuantityInput";
import CartContext from "../../context/CartContext";
import { checkoutAPI } from "../../Services/orderServices";
import { toast } from "react-toastify";

const CartPage = () => {
  let user = useContext(UserContext);
  let { cart, removeFromCart, updateCart, setCart } = useContext(CartContext);
  let subTotal = useMemo(() => {
    let total = 0;
    cart.forEach((item) => {
      if (item.product) {
        total += item.product.price * item.quantity;
      } else {
        console.warn("Skipping item with missing product:", item);
      }
    });

    return total;
  }, [cart]);

  let checkout = () => {
    let oldCart = [...cart];
    setCart([]);
    checkoutAPI()
      .then(() => {
        toast.success("order placed succesfully");
      })
      .catch(() => toast.error("something went wrong"));
    setCart(oldCart);
  };

  // useEffect(() => {
  //   let total = 0;
  //   cart.forEach((item) => {
  //     total += item.product.price * item.quantity;
  //   });

  //   setSubTotal(total);
  // }, [cart]);
  return (
    <section className="align_center cart_page">
      <div className="align_center user_info">
        <img
          src={`http://localhost:5000/profile/${user?.profilePic}`}
          alt="user profile"
        />
        <div>
          <p className="user_name">Name: {user?.name}</p>
          <p className="user_email">Email:{user?.email}</p>
        </div>
      </div>

      <Table headings={["Item", "Price", "Quantity", "Total", "Remove"]}>
        <tbody>
          {cart.map(({ product, quantity }, index) => {
            if (!product) {
              return (
                <tr key={index}>
                  <td colSpan="5" className="unavailable_product">
                    Product unavailable
                  </td>
                </tr>
              );
            }

            return (
              <tr key={product._id || index}>
                <td>{product.title}</td>
                <td>{product.price}</td>
                <td className="align_center table_quantity_input">
                  <QuantityInput
                    quantity={quantity}
                    stock={product.stock}
                    setQuantity={updateCart}
                    cartPage={true}
                    productId={product._id}
                    // onChange={(newQty) =>
                    //   updateCartQuantity(product._id, newQty)
                    // }
                  />
                </td>
                <td>${quantity * product.price}</td>
                <td>
                  <img
                    src={remove}
                    alt="remove icon"
                    className="cart_remove_icon"
                    onClick={() => removeFromCart(product._id)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>

        {/* <tbody>
          {cart.map(({ product, quantity }, index) => (
            <tr key={product._id || index}>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td className="align_center table_quantity_input">
                <QuantityInput quantity={quantity} stock={product.stock} />
              </td>
              <td>${quantity * product.price}</td>
              <td>
                <img
                  src={remove}
                  alt="remove icon"
                  className="cart_remove_icon"
                />
              </td>
            </tr>
          ))}
        </tbody> */}
        {/* <tbody>
          {cart.map(({ product, quantity }, index) => {
            if (!product) {
              console.warn("Skipping cart item with missing product:", {
                product,
                quantity,
              });
              return null; // Skip rendering if product is null or undefined
            }

            return (
              <tr key={product._id || index}>
                <td>{product.title}</td>
                <td>{product.price}</td>
                <td className="align_center table_quantity_input">
                  <QuantityInput
                    quantity={quantity}
                    stock={product.stock}
                    onChange={(newQty) =>
                      updateCartQuantity(product._id, newQty)
                    }
                  />
                </td>
                <td>${quantity * product.price}</td>
                <td>
                  <img
                    src={remove}
                    alt="remove icon"
                    className="cart_remove_icon"
                  />
                </td>
              </tr>
            );
          })}
        </tbody> */}
      </Table>

      <table className="cart_bill">
        <tbody>
          <tr>
            <td>Subtotal</td>
            <td>${subTotal}</td>
          </tr>

          <tr>
            <td>Ship Charge</td>
            <td>$5</td>
          </tr>

          <tr className="cart_bill_final">
            <td>Total</td>
            <td>${subTotal + 5}</td>
          </tr>
        </tbody>
      </table>
      <button className="search_button checkout_button" onClick={checkout}>
        Checkout
      </button>
    </section>
  );
};

export default memo(CartPage);
