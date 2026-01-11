import React, { useState } from 'react';
import '../App.css'
// NOTE: Remember to import your CSS file, e.g.:
// import './EcommercePage.css';

const SingleDivEcommercePage = () => {
    // --- 1. STATE MANAGEMENT ---
    const [products] = useState([
        { id: 1, name: "Wireless Earbuds Pro", price: 89.99, image: "https://via.placeholder.com/150x150?text=Buds" },
        { id: 2, name: "Travel Mug Deluxe", price: 29.50, image: "https://via.placeholder.com/150x150?text=Mug" },
        { id: 3, name: "Ergonomic Mousepad", price: 15.00, image: "https://via.placeholder.com/150x150?text=Pad" },
    ]);
    
    const [cart, setCart] = useState([]);

    // --- 2. HANDLERS ---
    const handleAddToCart = (productToAdd) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === productToAdd.id);
            if (existingItem) {
                // Increment quantity if item exists
                return prevCart.map(item =>
                    item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                // Add new item with quantity 1
                return [...prevCart, { ...productToAdd, quantity: 1 }];
            }
        });
        console.log(`${productToAdd.name} added.`);
    };

    // --- 3. CALCULATIONS ---
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        // 🚨 THIS IS THE ONE MAIN DIV that wraps every other element 🚨
        <div className="main-ecommerce-wrapper"> 
        
            {/* 1. HEADER SECTION */}
            <div className="header">
                <div className="logo-container">
                    <h1 className="site-title">E-Shop</h1>
                </div>
                <div className="nav-bar">
                    <button className="nav-link">Home</button>
                    <button className="nav-link">Shop</button>
                    <button className="nav-link">About</button>
                </div>
                <div className="cart-summary">
                    <p>🛒 Items: **{totalItems}**</p>
                </div>
            </div>

            {/* 2. HERO SECTION */}
            <div className="hero-section">
                <h2>Limited Time Offers</h2>
                <p>New customers get 10% off their first order!</p>
                <button className="shop-now-btn">Explore Deals</button>
            </div>

            {/* 3. PRODUCT GRID */}
            <div className="product-grid">
                <h3>Featured Products</h3>
                
                {/* Product Card Iteration */}
                <div className="products-container">
                    {products.map(product => (
                        <div key={product.id} className="product-card"> 
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-info">
                                <h4 className="product-name">{product.name}</h4>
                                <p className="product-price">${product.price.toFixed(2)}</p>
                                <button 
                                    className="add-to-cart-btn" 
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 4. CART VIEW */}
            <div className="cart-view">
                <h3>Your Shopping Cart</h3>
                {cart.length === 0 ? (
                    <p>Your cart is empty. Start shopping!</p>
                ) : (
                    <div className="cart-items-list">
                        {cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <p>{item.name} x {item.quantity}</p>
                                <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                        <div className="cart-total">
                            <h4>Grand Total: **${cartTotal.toFixed(2)}**</h4>
                        </div>
                        <button className="checkout-btn">Checkout</button>
                    </div>
                )}
            </div>

            {/* 5. FOOTER */}
            <div className="footer">
                <p>&copy; {new Date().getFullYear()} E-Shop Inc.</p>
                <div className="footer-links">
                    <a href="#">Support</a> | <a href="#">Careers</a>
                </div>
            </div>
            
        </div>
    );
};

export default SingleDivEcommercePage;