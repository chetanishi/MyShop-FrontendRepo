

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

function Fashions() {

    const [fashionProducts, setFashionProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { searchQuery } = useSearch();

    // Fetch all fashion products from your API
    useEffect(() => {

        const fetchFashionProducts = async () => {

            try {

                const response = await fetch(
                    "https://myshop-api-vcsj.onrender.com/api/fashions"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch fashion products");
                }

                const data = await response.json();

                setFashionProducts(data.fashions);

            } catch (err) {

                console.error("Error fetching fashion products:", err);
                setError("Unable to load fashion products");

            } finally {

                setLoading(false);

            }
        };

        fetchFashionProducts();

    }, []);

    // Loading
    if (loading) {
        return <h2 className="loading">Loading Fashion Products...</h2>;
    }

    // Search fashion products
    const searchFashionProduct = fashionProducts.filter((item) =>

        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())

    );

    // Error Message
    if (error) {
        return <h2 className="error-message">{error}</h2>;
    }

    return (

        <div className="products-container">

            <h1 className="products-heading">
                Fashion Collection
            </h1>

            {/* Products Grid */}
            <div className="products-grid">

                {searchFashionProduct.length > 0 ? (

                    searchFashionProduct.map((item) => (

                        <div
                            className="product-card"
                            key={item._id}
                            onClick={() => navigate(`/fashion/${item._id}`)}
                        >

                            {/* Product Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="product-image"
                            />

                            {/* Product Information */}
                            <div className="product-info">

                                <h3 className="product-title">
                                    {item.title}
                                </h3>

                                <p className="product-description">
                                    {item.description}
                                </p>

                                <p className="product-category">
                                    Category: {item.category}
                                </p>

                                {/* Product Price */}
                                <div className="fashions-price">

                                    <span className="fashions-current-price">
                                        ₹{Math.round(item.price).toLocaleString("en-IN")}
                                    </span>

                                    <span className="fashions-old-price">
                                        ₹{Math.round(
                                            item.discountPercentage > 0 &&
                                            item.discountPercentage < 100
                                                ? item.price / (1 - item.discountPercentage / 100)
                                                : item.price
                                        ).toLocaleString("en-IN")}
                                    </span>

                                    <span className="fashions-discount">
                                        {Math.round(item.discountPercentage)}% OFF
                                    </span>

                                </div>

                                <button className="view-details-btn">
                                    View Details
                                </button>

                            </div>

                        </div>

                    ))

                ) : (

                    <h2>Product Not Found</h2>

                )}

            </div>

        </div>
    );
}

export default Fashions;
