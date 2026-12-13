

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    fetchPhones,
    fetchLaptop,
    fetchTablets,
    fetchMobile_Accessires
} from "../ElectronicsAPI";

import "../HomeStyle/HomeElectronics.css";

function HomeElectronics() {

    const [electronics, setElectronics] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch Electronics
    useEffect(() => {

        const fetchElectronics = async () => {

            try {

                const results = await Promise.allSettled([
                    fetchLaptop(),
                    fetchPhones(),
                    fetchTablets(),
                    fetchMobile_Accessires()
                ]);

                // Get successful API responses
                const allProducts = results
                    .filter(result => result.status === "fulfilled")
                    .flatMap(result => result.value.products);

                    // console.log("All Products: ",allProducts);

                // Select one laptop and one phone
                const laptop = results[0].status === "fulfilled"
                    ? results[0].value.products[0]
                    : null;

                const phone = results[1].status === "fulfilled"
                    ? results[1].value.products[0]
                    : null;

                const tablet = results[2].status === "fulfilled" 
                 ?  results[2].value.products[0] : null;

                 const mobile_acc = results[3].status === "fulfilled"
                  ? results[3].value.products[0] : null ;

                const selectedProducts = [laptop, phone,tablet,mobile_acc].filter(Boolean);

                setElectronics(selectedProducts);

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

                    <div className="home-electronics-card" key={item.id}>

                        {/* Product Image */}
                        <div className="home-electronics-image">

                            <img
                                src={item.thumbnail}
                                alt={item.title}
                            />

                        </div>

                        {/* Product Details */}
                        <div className="home-electronics-info">

                            <h3>{item.title}</h3>

                            <div className="electronics-rating">

                                <span className="electronics-stars">
                                    ★★★★★
                                </span>

                                <span>{item.rating}</span>

                            </div>

                            <div className="electronics-price">

                                <span className="electronics-current-price">
                                    ₹{Math.round(item.price * 20).toLocaleString("en-IN")}
                                </span>

                                <span className="electronics-old-price">
                                    ₹{Math.round(
                                        item.price *
                                        (1 + item.discountPercentage / 100) *
                                        85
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
                                    navigate(`/electronic/${item.id}`)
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
