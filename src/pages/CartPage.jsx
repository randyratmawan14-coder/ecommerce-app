import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function CartPage(){

    const {cart , totalPrice} = useCart();
    const navigate = useNavigate();

    const isCartEmpty = cart.length === 0;

    function handleProceedCheckout(){
        if(isCartEmpty){
            alert("Sorry your cart is empty");
            return;
        }

        navigate("/checkout")
    }

    return(
        <>
            <Navbar />

            <section className="cart-page">
                <h1>Your Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items-box">
                        {isCartEmpty ? (
                            <p>Your Cart is Empty</p>
                        ) : (
                            cart.map((item) => 
                                <CartItem 
                                    key={item.id}
                                    item={item}
                                />
                            )
                        )}
                    </div>

                    <div className="cart-summary">
                            <h2>Total</h2>
                            <h3>Rp {totalPrice.toLocaleString("id-ID")}</h3>

                            <button id="proccedBtn" onClick={handleProceedCheckout}>
                                Proceed to Checkout
                            </button>
                    </div>
                </div>
            </section>

            <Footer 
                storeName="Rabel Store"
                tagline="Premium gadgets for modern lifestyle."
            />
        </>
    )
}

export default CartPage