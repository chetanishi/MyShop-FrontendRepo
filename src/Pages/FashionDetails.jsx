
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./ProductDetails.css";
import { useCart } from "../context/CartContext";

function FashionDetails() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState("");
    const [error, setError] = useState("");

    const { addToCart } = useCart();

    useEffect(() => {

        const fetchProduct = async () => {

            setLoading(true);
            setError("");

            try {

                const response = await fetch(
                    `https://myshop-api-vcsj.onrender.com/api/fashions/${id}`
                );

                if (!response.ok) {
                    throw new Error("Product Not Found");
                }

                const data = await response.json();

                setProduct(data.fashion);

                // Your new API uses a single image field
                setSelectedImage(data.fashion.image || "");

            }
            catch (err) {

                console.error("Error fetching fashion product:", err);
                setError(err.message);

            }
            finally {

                setLoading(false);

            }

        };

        fetchProduct();

    }, [id]);

    // Loading
    if (loading) {

        return (
            <h2 className="loading">
                Product Loading...
            </h2>
        );

    }

    // Error
    if (error || !product) {

        return (
            <div className="product-details-container">

                <h2 className="error-message">
                    {error || "Product Not Found"}
                </h2>

            </div>
        );

    }

    return (

        <div className="product-details-container">

            {/* Back Button */}
            <button
                className="back-btn"
                onClick={() => navigate("/fashions")}
            >
                ← Back to Fashions
            </button>

            <div className="product-details-card">

                {/* Product Image */}
                <div className="product-details-image">

                    <img
                        src={selectedImage}
                        alt={product.title}
                        className="main-product-image"
                    />

                </div>

                {/* Product Information */}
                <div className="product-details-info">

                    <h1>{product.title}</h1>

                    <p className="details-category">
                        Category: {product.category}
                    </p>

                    <p className="details-description">
                        <strong>Description:</strong> {product.description}
                    </p>

                    {/* Product Price */}
                    <div className="fashions-price">

                        <span className="fashions-current-price">
                            ₹{Math.round(product.price).toLocaleString("en-IN")}
                        </span>

                        <span className="fashions-old-price">
                            ₹{Math.round(
                                product.discountPercentage > 0 &&
                                product.discountPercentage < 100
                                    ? product.price / (1 - product.discountPercentage / 100)
                                    : product.price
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
                        <strong>Stock:</strong> {product.stock ?? "N/A"}
                    </p>

                    <p>
                        <strong>Discount:</strong> {product.discountPercentage ?? 0}%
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

export default FashionDetails;
