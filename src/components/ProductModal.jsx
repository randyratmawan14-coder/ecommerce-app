import { useState } from "react";
import { useCart } from "../context/CartContext";

function ProductModal({product , onClose}){
    // jumlah yang akan di pilih modal ini saja , belum termasuk  kranjang
    const [quantity , setQuantity] = useState(1);
    const {addToCart} = useCart();

    function increaseQuantity(){
        setQuantity((prevQuantity) => prevQuantity + 1 );
    }

    function decreaseQuantity(){
        setQuantity((prevQuantity) => Math.max(1, prevQuantity - 1))
    }

    function handleAddToCart(){
        addToCart(product, quantity)
        onClose();
    }

    // modal hanya menutup jika yang di klik layar gelapnya 
    function handleBackdropClick(e){
        if(e.target === e.currentTarget){
            onClose()
        }
    }

    return(
        <>
            <section 
                className="modal-product"
                onClick={handleBackdropClick}
            >
                <div className="modal-content">
                    <img id="modal-image" src={product.image} alt={product.name} />
                    <h2>{product.name}</h2>
                    <p>Rp {product.price.toLocaleString("id-ID")}</p>

                    <div className="qty-box">
                        <button onClick={decreaseQuantity}>
                            -
                        </button>
                        <span>{quantity}</span>
                        <button onClick={increaseQuantity}>
                            +
                        </button>
                    </div>

                    <button id="modal-add" onClick={handleAddToCart}> 
                        Add to cart
                    </button>
                </div>
            </section>
        </>
    )
}

export default ProductModal