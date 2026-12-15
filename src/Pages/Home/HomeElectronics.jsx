
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../HomeStyle/HomeElectronics.css";

function HomeElectronics() {

    const [electronics, setElectronics] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch Electronics from MyShop API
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

                // Select first 4 products
                setElectronics(data.electronics.slice(0, 4));

            } catch (error) {

                console.log("Error fetching electronics:", error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchElectronics();

    }, []);

    if (loading) {
        return <p className="electronics-loading">Loading electronics...</p>;
    }

    return (

        <section className="home-electronics">

            {/* Section Header */}
            <div className="home-electronics-title">

                <div className="electronics-icon">
                    💻
                </div>

                <div>
                    <h2>Electronics</h2>
                    <p>Latest electronics items for you</p>
                </div>

            </div>

            {/* Electronics Cards */}
            <div className="home-electronics-grid">

                {electronics.map((item) => (

                    <div
                        className="home-electronics-card"
                        key={item._id}
                    >

                        {/* Product Image */}
                        <div className="home-electronics-image">

                            <img
                                src={item.image}
                                alt={item.title}
                            />

                        </div>

                        {/* Product Details */}
                        <div className="home-electronics-info">

                            <h3>{item.title}</h3>

                            <div className="electronics-price">

                                <span className="electronics-current-price">
                                    ₹{Math.round(item.price).toLocaleString("en-IN")}
                                </span>

                                <span className="electronics-old-price">
                                    ₹{Math.round(
                                        item.discountPercentage > 0 &&
                                        item.discountPercentage < 100
                                            ? item.price / (1 - item.discountPercentage / 100)
                                            : item.price
                                    ).toLocaleString("en-IN")}
                                </span>

                                <span className="electronics-discount">
                                    {Math.round(item.discountPercentage)}% OFF
                                </span>

                            </div>

                            <p className="electronics-description">
                                {item.description}
                            </p>

                            <button
                                className="electronics-details-btn"
                                onClick={() =>
                                    navigate(`/electronic/${item._id}`)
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

export default HomeElectronics;
