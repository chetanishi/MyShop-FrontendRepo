
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    menCloth,
    womenCloth,
    womenTops,
    mensShoes,
    womensShoes
} from "../FashionsAPI";

import "../HomeStyle/HomeFashions.css";

function HomeFashions() {

    const [fashions, setFashions] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch Fashion Products
    useEffect(() => {

        const fetchFashions = async () => {

            try {

                const results = await Promise.allSettled([
                    menCloth(),
                    womenCloth(),
                    womenTops(),
                    mensShoes(),
                    womensShoes()
                ]);

                // Select one men's and one women's product
                const menProduct =
                    results[0].status === "fulfilled"
                        ? results[0].value.products[0]
                        : null;

                const womenProduct =
                    results[1].status === "fulfilled"
                        ? results[1].value.products[0]
                        : null;

                const menShoes = results[2].status === "fulfilled"
                    ? results[3].value.products[2] : null;

                const womenShoes = results[3].status === "fulfilled"
                    ? results[4].value.products[4] : null;

                const selectedProducts = [
                    menProduct,
                    womenProduct,
                    menShoes,
                    womenShoes
                ].filter(Boolean);

                setFashions(selectedProducts);

            } catch (error) {

                console.log("Error fetching fashions:", error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchFashions();

    }, []);

    // Loading State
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
                        key={item.id}
                    >

                        {/* Product Image */}
                        <div className="home-fashions-image">

                            <img
                                src={item.thumbnail}
                                alt={item.title}
                            />

                        </div>

                        {/* Product Details */}
                        <div className="home-fashions-info">

                            <h3>{item.title}</h3>

                            {/* Rating */}
                            <div className="fashions-rating">

                                <span className="fashions-stars">
                                    ★★★★★
                                </span>

                                <span>
                                    {item.rating}
                                </span>

                            </div>

                            {/* Price */}
                            <div className="fashions-price">

                                <span className="fashions-current-price">
                                    ₹{Math.round(
                                        item.price * 20
                                    ).toLocaleString("en-IN")}
                                </span>

                                <span className="fashions-old-price">
                                    ₹{Math.round(
                                        item.price *
                                        (1 + item.discountPercentage / 100) *
                                        85
                                    ).toLocaleString("en-IN")}
                                </span>

                                <span className="fashions-discount">
                                    {Math.round(
                                        item.discountPercentage
                                    )}% OFF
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
                                    navigate(`/fashion/${item.id}`)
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
