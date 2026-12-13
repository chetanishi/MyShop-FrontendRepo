
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";
import { useCart } from "../context/CartContext";

function ProductDetails() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { addToCart } = useCart();

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error Fetching Product: ", error);
                setError(error.message);
                setLoading(false);
            });

    }, [id]);

    if (loading) {
        return <h2 className="loading">Loading Product Details...</h2>;
    }

    if (error) {
        return <h2 className="error-message">{error}</h2>;
    }

    return (
        <div className="product-details-container">

            <button
                className="back-btn"
                onClick={() => navigate("/products")}
            >
                ← Back to Products
            </button>

            <div className="product-details-card">

                <div className="product-details-image">
                    <img
                        src={product.images[0]}
                        alt={product.title}
                    />
                </div>

                <div className="product-details-info">

                    <h1>{product.title}</h1>

                    <p className="details-category">
                        Category: {product.category}
                    </p>

                    <p className="details-description">
                        {product.description}
                    </p>

                    <div className="fashions-price">

                        <span className="fashions-current-price">
                            ₹{Math.round(
                                product.price * 20
                            ).toLocaleString("en-IN")}
                        </span>

                        <span className="fashions-old-price">
                            ₹{Math.round(
                                product.price *
                                (1 + product.discountPercentage / 100) *
                                85
                            ).toLocaleString("en-IN")}
                        </span>

                        <span className="fashions-discount">
                            {Math.round(
                                product.discountPercentage
                            )}% OFF
                        </span>

                    </div>


                    <p>
                        <strong>Brand:</strong> {product.brand || "N/A"}
                    </p>

                    <p>
                        <strong>Rating:</strong> ⭐ {product.rating}
                    </p>

                    <p>
                        <strong>Stock:</strong> {product.stock} units
                    </p>

                    <p>
                        <strong>Availability:</strong> {product.availabilityStatus}
                    </p>

                    <p>
                        <strong>Discount:</strong> {product.discountPercentage}%
                    </p>

                    <p>
                        <strong>SKU:</strong> {product.sku}
                    </p>

                    <p>
                        <strong>Warranty:</strong> {product.warrantyInformation}
                    </p>

                    <p>
                        <strong>Shipping:</strong> {product.shippingInformation}
                    </p>

                    <button className="add-to-cart-btn" onClick={() => {
                        addToCart({
                            ...product,
                            price: Math.round(product.price * 20),
                            cartKey: `product-${product.id}`
                        })
                    }}>
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
