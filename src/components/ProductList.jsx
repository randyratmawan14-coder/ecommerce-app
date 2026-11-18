import ProductCard from "./ProductCard"

function ProductList({products , onSelectProduct}){
    return(
        <>
            <section id="home">
                <div id="product-container">
                    {products.map((product) => (
                        <ProductCard 
                            key={product.id}
                            product={product}
                            onSelect={onSelectProduct}
                        />
                    ))}
                </div>
            </section>
        </>
    )
}

export default ProductList