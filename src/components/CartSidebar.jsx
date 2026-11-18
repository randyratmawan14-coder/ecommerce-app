import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";

function CartSidebar({ isOpen, onClose }) {
  const { cart, totalPrice } = useCart();

  // Kelas "active" membuat sidebar dan overlay muncul (lihat style.css).
  const activeClass = isOpen ? "active" : "";

  return (
    <>
      <div className={`cart-overlay ${activeClass}`} onClick={onClose}></div>

      <div id="cart-sidebar" className={activeClass}>
        <h2>Your Cart</h2>

        <div id="cart-items">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <h3>Total : Rp {totalPrice.toLocaleString("id-ID")}</h3>

        <Link to="/cart">
          <button id="checkoutBtn">View Cart</button>
        </Link>
      </div>
    </>
  );
}

export default CartSidebar;