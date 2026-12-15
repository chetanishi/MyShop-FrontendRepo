
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../HomeStyle/HomeFashions.css";

function HomeFashions() {

    const [fashions, setFashions] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch Fashion Products from MyShop API
    useEffect(() => {

        const fetchFashions = async () => {

            try {

                const response = await fetch(
                    "https://myshop-api-vcsj.onrender.com/api/fashions"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch fashion products");
                }

                const data = await response.json();

                // Select first 4 fashion products
                setFashions(data.fashions.slice(0, 4));

            } catch (error) {

                console.log("Error fetching fashions:", error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchFashions();

    }, []);

    if (loading) {
        return (
            <p className="fashions-loading">
                Loading fashions...
            </p>
        );
    }

    return (

        <section className="home-fashions">

            {/* Section Header */}
            <div className="home-fashions-title">

                <div className="fashions-icon">
                    👕
                </div>

                <div>
                    <h2>Fashions</h2>
                    <p>Trendy fashion for everyone</p>
                </div>

            </div>

            {/* Fashion Cards */}
            <div className="home-fashions-grid">

                {fashions.map((item) => (

                    <div
                        className="home-fashions-card"
                        key={item._id}
                    >

                        {/* Product Image */}
                        <div className="home-fashions-image">

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                        </div>

                        {/* Product Details */}
                        <div className="home-fashions-info">

                            <h3>{item.title}</h3>

                            {/* Price */}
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

                            {/* Description */}
                            <p className="fashions-description">
                                {item.description}
                            </p>

                            {/* Details Button */}
                            <button
                                className="fashions-details-btn"
                                onClick={() =>
                                    navigate(`/fashion/${item._id}`)
                                }
                            >
                                View Details
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );
}

export default HomeFashions;
