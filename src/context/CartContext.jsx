import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // Save cart items in localStorage
    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    // Add product to cart
    const addToCart = (product) => {

        setCartItems((prevItems) => {

            const existingProduct = prevItems.find(
                (item) => item.cartKey === product.cartKey
            );

            if (existingProduct) {
                return prevItems.map((item) =>
                    item.cartKey === product.cartKey
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    ...product,
                    quantity: 1
                }
            ];
        });
    };

    // Remove product from cart
    const removeFromCart = (cartKey) => {
        setCartItems((prevItems) =>
            prevItems.filter((item) => item.cartKey !== cartKey)
        );
    };

    // Increase quantity
    const increaseQuantity = (cartKey) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.cartKey === cartKey
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Decrease quantity
    const decreaseQuantity = (cartKey) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) =>
                    item.cartKey === cartKey
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Calculate total items
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Calculate total price
    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                cartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

// Custom hook
export const useCart = () => useContext(CartContext);