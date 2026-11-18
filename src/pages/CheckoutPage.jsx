import { useState } from "react"
import { useNavigate } from "react-router-dom"
import OrderModal from "../components/OrderModal"
import { useCart } from "../context/CartContext"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"

function CheckoutPage(){

    const {cart , totalPrice , clearCart} = useCart();
    const navigate = useNavigate();

    const [completedOrder , setCompletedOrder] = useState(null);

    const isCartEmpty = cart.length === 0;

    function handleSubmit(e) {
        e.preventDefault();

        if(isCartEmpty){
            alert("Your Cart is Empty");
            return;
        }

        setCompletedOrder({items: cart , total : totalPrice});
        clearCart();
    }

    function handleContinueShopping(){
        navigate("/")
    }

    return (
        <>
            <Navbar />

            <section className="checkout-page">
                <h1>Checkout</h1>

                <div className="checkout-layout">
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <h2>Shipping Detail</h2>

                        <input 
                            type="text"
                            placeholder="Full Name"
                            required
                        />
                        <input 
                            type="text" 
                            placeholder="Address"
                            required
                        />

                        <h2>Payment</h2>

                        <select defaultValue="" required>
                            <option value="">Select Payment Method</option>
                            <option value="cod">Cash On Delivery</option>
                            <option value="transfer">Bank Transfer</option>
                        </select>

                        <button type="submit">
                            Place Order
                        </button>
                    </form>

                    <div className="checkout-summary">
                        <h2>Order Summary</h2>

                        <div id="order-summary">
                            {isCartEmpty ? (
                                <p>Your Cart is Empty</p>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id}>
                                        <p>{item.name} {item.quantity}</p>
                                        <p>
                                            Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="summary-total">
                            <p>Total</p>
                            <h3>Rp {totalPrice.toLocaleString("id-ID")}</h3>
                        </div>
                    </div>
                </div>
            </section>

            {completedOrder && (
                <OrderModal 
                    order={completedOrder}
                    onContinue={handleContinueShopping}
                />
            )}

            <Footer 
                storeName="Rabel Store"
                tagline="Premium gadgets for modern lifestyle."
            />
        </>
    )
}

export default CheckoutPage