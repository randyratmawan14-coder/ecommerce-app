import { useEffect, useState } from "react";

const API_URL = "https://dummyjson.com/products?limit=0&select=title,price,category,thumbnail";

const USD_TO_IDR = 18000;

function normalizeProduct(apiProduct){
    return {
        id : apiProduct.id,
        name : apiProduct.title,
        price : Math.round((apiProduct.price * USD_TO_IDR) / 1000) * 1000,
        category : apiProduct.category,
        image : apiProduct.thumbnail,
    };
}

export function useProducts(){
    const [products , setProducts] = useState([]);
    const [isLoading , setIsLoading] = useState(true);
    const [error , setError] = useState(null);

    useEffect(() => {
        let isIgnored = false;

        async function loadProducts() {
            try {
                const res = await fetch(API_URL);

                if(!res.ok) {
                    throw new Error("Failed to load products")
                }

                const data = await res.json();

                if(!isIgnored){
                    setProducts(data.products.map(normalizeProduct))
                }

            }catch (err){
                if(!isIgnored){
                    setError(err.message);
                }
            } finally {
                if(!isIgnored){
                    setIsLoading(false)
                }
            }
        }

        loadProducts();

        return () => {
            isIgnored = true;
        }
    }, []);

    return {products , isLoading , error}
}