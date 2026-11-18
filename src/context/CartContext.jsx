import { createContext , useContext , useEffect , useState } from "react";

const CART_STORAGE_KEY = "cart";

const CartContext = createContext(null);

// membaca keranjang tersimpan dibungkus try/catch karena 
// json.parse bisa error kalo datanya rusak

function loadCartFromStorage(){
    try{
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch {
        return []
    }
}

export function CartProvider({children}) {
    const [cart , setCart] = useState(loadCartFromStorage);

    // setiap kali cart berubah , simpan ke local storage
    useEffect(() => {
        localStorage.getItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    function addToCart(product , quantity = 1){
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);

            // kalo produk sudah ada , tambah jumlahnya aja

            if(existingItem) {
                return prevCart.map((item) => 
                item.id === product.id
                ? {...item , quantity : item.quantity + 1 }
                :item
                );
            }
            
            return[...prevCart, {...product, quantity }]
        });
    }

    function increaseQuantity(productId){
        setCart((prevCart) =>
            prevCart.map((item) => 
                item.id === productId
                ? {...item , quantity : item.quantity + 1}
                : item
            )
        );
    }

    function decreaseQuantity(productId){
        setCart((prevCart) => 
            prevCart.map((item) => 
                item.id === productId
                ? {...item , quantity : item.quantity - 1}
                : item
            )
            // item yang jumlah nya 0 dibuang dari kranjang
            .filter((item) => item.quantity > 0)
        );
    }

    function removeFromCart(productId){
        setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
    }

    function clearCart(){
        setCart([])
    }

    // nilai turunan dihitung dari cart , tidak perlu state sendiri 

    const totalQuantity = cart.reduce((sum , item) => sum + item.quantity , 0)
    const totalPrice = cart.reduce((sum , item ) => sum + item.price * item.quantity , 0);

    const value = {
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalQuantity,
        totalPrice
    };

    return <CartContext.Provider value={value}>
        {children}
    </CartContext.Provider>

}

export function useCart(){
    const context = useContext(CartContext);

    if(context === null) {
        throw new Error("usecart harus dipakai dalam cart provider")
    }

    return context
}

