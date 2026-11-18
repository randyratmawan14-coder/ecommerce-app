import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import { useProducts } from "../hooks/useProducts";
import ProductList from "../components/ProductList";
import ProductModal from "../components/ProductModal";
import CartSidebar from "../components/CartSidebar";

function filterAndSortProducts(productList , searchTerm , category , sortBy){
        const search = searchTerm.toLowerCase();

        const filtered = productList.filter((product) => {
            const matchSearch = product.name.toLowerCase().includes(search);
            const matchCategory = category === "all" || product.category === category

            return matchSearch && matchCategory
        });

        switch (sortBy) {
            case "low-high" : 
            filtered.sort((a,b) => a.price - b.price)
            break;

            case "high-low":
            filtered.sort((a, b) => b.price - a.price)
            break;

            case "a-z":
            filtered.sort((a,b) => a.name.localeCompare(b.name))
            break;
        }

        return filtered
    }

function HomePage(){

    const {products , isLoading , error} = useProducts();
    
    const [searchTerm , setSearchTerm] = useState("");
    const [category , setCatgory] = useState("all");
    const [sortBy , setSortBy] = useState("default");
    const [selectedProduct , setSelectedProduct] = useState(null)
    const [isCartOpen , setIsCartOpen] = useState(false);
    
    const categories = [...new Set(products.map((product) => product.category))];

    const visibleProducts = filterAndSortProducts(
        products,
        searchTerm,
        category,
        sortBy
    )
    
    function toggleCart(){
        console.log("icon click")
        setIsCartOpen((prevIsOpen) => !prevIsOpen)
    }

    function closeCart(){
        setIsCartOpen(false);
    }

    function closeModal(){
        setSelectedProduct(null)
    }

    return(
        <>
            <Navbar 
                showControl
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                categories={categories}
                category={category}
                onCategoryChange={setCatgory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onCartClick={toggleCart}
            />

            <Hero 
                title="Rabel Store, The Best Way to Buy Products You Love."
                subtitle="Discover amazing stuff with simple design"
            />

            {isLoading && <p className="status-message">Loading Products...</p>}
            {error && <p className="status-message">{error}</p>}

           {!isLoading && !error &&(
            <ProductList 
                products={visibleProducts}
                onSelectProduct={setSelectedProduct}
            />
           )}

            {selectedProduct && (
                <ProductModal 
                    product={selectedProduct}
                    onClose={closeModal}
                />
            )}

            <CartSidebar 
                isOpen={isCartOpen}
                onClose={closeCart}
            />

            <Footer 
                storeName="Rabel Store"
                tagline="Premium gadgets for modern lifestyle."
            />
        </>
    )
}

export default HomePage
