
import "./Products.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

function Electronics() {
    const [electronics, setElectronics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { searchQuery } = useSearch();

    useEffect(() => {
        const fetchElectronics = async () => {
            try {
                const response = await fetch(
                    "https://myshop-api-vcsj.onrender.com/api/electronics"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch electronics");
                }

                const data = await response.json();
                setElectronics(data.electronics);
            } catch (err) {
                console.error("Electronics API Error:", err);
                setError("Unable to load electronics products");
            } finally {
                setLoading(false);
            }
        };

        fetchElectronics();
    }, []);

    if (loading) {
        return <h2 className="loading">Electronics Products Loading...</h2>;
    }

    if (error) {
        return <h2 className="error-message">{error}</h2>;
    }

    const ElectronicSearchProduct = electronics.filter((product) =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="products-container">

            <h2 className="products-heading">Electronics Products</h2>

            <div className="products-grid">
                {ElectronicSearchProduct.length > 0 ? (
                    ElectronicSearchProduct.map((item) => (
                        <div
                            className="product-card"
                            key={item._id}
                            onClick={() => navigate(`/electronic/${item._id}`)}
                        >
                            <img
                                className="product-image"
                                src={item.image}
                                alt={item.title}
                            />

                            <div className="product-info">

                                <h2 className="product-title">
                                    Title : {item.title}
                                </h2>

                                <p className="product-description">
                                    Description : {item.description}
                                </p>

                                <p className="product-category">
                                    Category : {item.category}
                                </p>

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

export default Electronics;
