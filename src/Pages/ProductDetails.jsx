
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
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `https://myshop-api-vcsj.onrender.com/api/products/${id}`
                );

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data = await response.json();

                // Your backend returns { success, product }
                setProduct(data.product);
            } catch (error) {
                console.log("Error Fetching Product:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return <h2 className="loading">Loading Product Details...</h2>;
    }

    if (error || !product) {
        return <h2 className="error-message">{error || "Product not found"}</h2>;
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
                        src={product.image}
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
                            ₹{product.price.toLocaleString("en-IN")}
                        </span>

                        <span className="fashions-old-price">
                            ₹{Math.round(
                                product.price / (1 - product.discountPercentage / 100)
                            ).toLocaleString("en-IN")}
                        </span>

                        <span className="fashions-discount">
                            {Math.round(product.discountPercentage)}% OFF
                        </span>

                    </div>

                    <p>
                        <strong>Brand:</strong> {product.brand || "N/A"}
                    </p>

                    <p>
                        <strong>Stock:</strong> {product.stock} units
                    </p>

                    <p>
                        <strong>Discount:</strong> {product.discountPercentage}%
                    </p>

                    <button
                        className="add-to-cart-btn"
                        onClick={() => {
                            addToCart({
                                ...product,
                                price: product.price,
                                cartKey: `product-${product._id}`
                            });
                        }}
                    >
                        Add to Cart
                    </button>

                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
