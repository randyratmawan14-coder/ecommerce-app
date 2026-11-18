import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function formatCategoryName(slug){
    return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function Navbar({
    showControl = false,
    categories = [],
    searchTerm,
    onSearchChange,
    category,
    onCategoryChange,
    sortBy,
    onSortChange,
    onCartClick,
}) {

    const {totalQuantity} = useCart();

    return(
        <>
            <header className="navbar">
                <Link to="/" className="logo">
                    Rabel Store
                </Link>

            {showControl && (
                <>
                    <input 
                        className="search-bar"
                        type="text" 
                        placeholder="Search Product..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />

                    <div className="filter">
                        <select
                            value={category}
                            onChange={(e) => onCategoryChange(e.target.value)}
                        >
                            <option value="all">All</option>
                            
                            {categories.map((categoryName) => (
                                <option key={categoryName} value={categoryName}>
                                    {formatCategoryName(categoryName)}
                                </option>
                            ))}
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value)}
                        >
                            <option value="default">Sort</option>
                            <option value="low-high">Price ↑</option>
                            <option value="high-low">Price ↓</option>
                            <option value="a-z">A-Z</option>
                        </select>
                    </div>

                    <div className="cart-container" onClick={onCartClick}>
                        <i className="fa-solid fa-bag-shopping"></i>
                        <span id="cart-count">{totalQuantity}</span>
                    </div>
                </>
            )}

            </header>
        </>
    )
}

export default Navbar