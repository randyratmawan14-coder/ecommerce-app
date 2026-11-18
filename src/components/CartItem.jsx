import { useCart } from "../context/CartContext"

function CartItem({item}){

    console.log(item);

    const {increaseQuantity , decreaseQuantity , removeFromCart} = useCart();

    const subtotal = item.price * item.quantity;
    
    return(
        <>
            <div className="cart-item">
                <p>{item.name}</p>
                <p>{item.price.toLocaleString("id-ID")}</p>

                <div className="qty-control">
                    <button onClick={() => decreaseQuantity(item.id)}>
                        -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>
                        +
                    </button>
                </div>

                <p>Rp {subtotal.toLocaleString("id-ID")}</p>

                <button id="modal-add" onClick={() => removeFromCart(item.id)}>
                    Remove
                </button>
            </div>
        </>
    )
}

export default CartItem