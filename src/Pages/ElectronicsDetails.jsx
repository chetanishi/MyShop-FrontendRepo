
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    fetchPhones,
    fetchLaptop,
    fetchTablets,
    fetchMobile_Accessires
} from "./ElectronicsAPI";

import "./ProductDetails.css";
import { useCart } from "../context/CartContext";

function ElectronicsDetails() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState("");
    const [error, setError] = useState("");

    const {addToCart} = useCart();

    useEffect(() => {

        const fetchProduct = async () => {

            setLoading(true);
            setError("");

            try {

                const results = await Promise.allSettled([
                    fetchPhones(),
                    fetchLaptop(),
                    fetchTablets(),
                    fetchMobile_Accessires()
                ]);

                const allProduct = results
                    .filter((result) => result.status === "fulfilled")
                    .flatMap((result) => result.value.products);

                const selectedProduct = allProduct.find(
                    (item) => item.id === Number(id)
                );

                if (selectedProduct) {
                    setProduct(selectedProduct);
                    setSelectedImage(selectedProduct.images[0]);
                }
                else {
                    setError("Product Not Found");
                }

            }
            catch (err) {
                setError(`Something went Wrong: ${err.message}`);
            }
            finally {
                setLoading(false);
            }

        };

        fetchProduct();

    }, [id]);

    if (loading) {
        return (
            <h2 className="loading">
                Product Loading...
            </h2>
        );
    }

    if (error) {
        return (
            <div className="product-details-container">
                <h2 className="error-message">{error}</h2>
            </div>
        );
    }

    return (
        <div className="product-details-container">

            
              <button
                className="back-btn"
                onClick={() => navigate("/electronics")}
            >
                ← Back to Electronics
            </button>

            <div className="product-details-card">

                

                {/* Product Image */}
                <div className="product-details-image">

                    {/* Main Image */}
                    <img
                        src={selectedImage}
                        alt={product.title}
                        className="main-product-image"
                    />

                    {/* Thumbnail Images */}
                    <div className="product-thumbnails">
                        {product.images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`${product.title} ${index + 1}`}
                                className={`thumbnail-image ${selectedImage === image ? "active-thumbnail" : ""
                                    }`}
                                onClick={() => setSelectedImage(image)}
                            />
                        ))}
                    </div>

                </div>



                {/* Product Information */}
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
                        <strong>Rating:</strong> {product.rating}
                    </p>

                    <p>
                        <strong>Stock:</strong> {product.stock}
                    </p>

                    <p>
                        <strong>Discount:</strong> {product.discountPercentage}%
                    </p>

                    <button className="add-to-cart-btn"  onClick={() => {
                        addToCart({
                            ...product,
                            price: Math.round(product.price * 20),
                            cartKey: `fashion-${product.id}`
                        })
                    }}>
                        Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ElectronicsDetails;
