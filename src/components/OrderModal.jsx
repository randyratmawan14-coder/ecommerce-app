function OrderModal({order , onContinue}){
    return(
        <>
            <div className="modal-checkout">
                <div className="modal-content">
                    <h2>Order Successful</h2>
                    <p>Thank you for your order</p>

                    <ul>
                        {order.items.map((item) => (
                            <li key={item.id}>
                                {item.name} - {item.quantity} x Rp {" "}
                                {item.price.toLocaleString("id-Id")}
                            </li>
                        ))}
                    </ul>

                    <p>
                        Total : Rp {order.total.toLocaleString("id-ID")}
                    </p>

                    <button id="continueBtn" onClick={onContinue}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        </>
    )
}

export default OrderModal