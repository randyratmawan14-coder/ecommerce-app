function ProductCard({product , onSelect}){

    return(
        <>
            <div className="product-card" onClick={() => onSelect(product)}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>Rp {product.price.toLocaleString("id-ID")}</p>
                <button>
                    Add to cart
                </button>
            </div>
        </>
    )
}

export default ProductCard