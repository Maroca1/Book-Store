import React from "react";
import { useCart } from "../../CartContext";
import "./CartItems.css";

const CartItems = ({ toggleSidebar }) => {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Shopping Cart</h2>
        <button className="close-btn" onClick={toggleSidebar}>
          &times;
        </button>
      </div>
      <div className="cart-items">
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.title}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <p className="cart-item-title">{item.title}</p>
                <p className="cart-item-quantity">
                  {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <button
                className="remove-item-btn"
                onClick={() => removeFromCart(item.id)}
              >
                &times;
              </button>
            </div>
          ))
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
      <div className="sidebar-footer">
        <p className="subtotal">
          Subtotal: <span>${totalPrice.toFixed(2)}</span>
        </p>
        <button className="closee-btn" onClick={toggleSidebar}>
          Close
        </button>
        <button className="checkout-btn">Check Out</button>
      </div>
    </div>
  );
};

export default CartItems;
