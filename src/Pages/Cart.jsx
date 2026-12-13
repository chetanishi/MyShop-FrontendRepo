
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {

    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        cartTotal
    } = useCart();

    const navigate = useNavigate();

    return (
        <div className="cart-container">

            <h2>My Shopping Cart</h2>

            {cartItems.length === 0 ? (

                <div className="empty-cart">
                    <h3>Your cart is empty!</h3>
                    <p>Add some products to get started.</p>

                    <button onClick={() => navigate("/products")}>
                        Continue Shopping
                    </button>
                </div>

            ) : (

                <div className="cart-content">

                    <div className="cart-items">

                        {cartItems.map((item) => (

                            <div className="cart-item" key={item.cartKey}>

                                <img
                                    src={item.thumbnail || item.image}
                                    alt={item.title}
                                />

                                <div className="cart-item-details">

                                    <h3>{item.title}</h3>

                                    <p>Price: ₹{item.price}</p>

                                    <div className="quantity-controls">

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(item.cartKey)
                                            }
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(item.cartKey)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <p>
                                        Subtotal: ₹
                                        {(
                                            item.price * item.quantity
                                        ).toFixed(2)}
                                    </p>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeFromCart(item.cartKey)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="cart-summary">

                        <h3>Order Summary</h3>

                        <div className="summary-row">
                            <span>Total Items:</span>
                            <span>
                                {cartItems.reduce(
                                    (total, item) =>
                                        total + item.quantity,
                                    0
                                )}
                            </span>
                        </div>

                        <div className="summary-row">
                            <span>Total Price:</span>
                            <span>₹{cartTotal.toFixed(2)}</span>
                        </div>

                        <button className="checkout-btn">
                            Proceed to Checkout
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;