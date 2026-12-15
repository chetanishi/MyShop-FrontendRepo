
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../HomeStyle/HomeProducts.css";

function HomeProducts() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch products from MyShop API
    useEffect(() => {

        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "https://myshop-api-vcsj.onrender.com/api/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                // Select first 2 products
                setProducts(data.products.slice(0, 2));

            } catch (error) {
                console.log(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    // Loading state
    if (loading) {
        return <p className="home-loading">Loading products...</p>;
    }

    return (
        <section className="home-products">

            {/* Section Header */}
            <div className="home-products-title">
                <div className="products-icon">
                    🛒
                </div>
                <div>
                    <h2>Products</h2>
                    <p>Explore our latest products</p>
                </div>
            </div>

            {/* Product Cards */}
            <div className="home-products-grid">

                {products.map((product) => (

                    <div
                        className="home-product-card"
                        key={product._id}
                    >

                        {/* Product Image */}
                        <div className="home-product-image">

                            <img
                                src={product.image}
                                alt={product.title}
                            />

                        </div>

                        {/* Product Details */}
                        <div className="home-product-info">

                            <h3>{product.title}</h3>

                            <div className="home-product-price">

                                <span className="current-price">
                                    ₹{Math.round(product.price).toLocaleString("en-IN")}
                                </span>

                                <span className="old-price">
                                    ₹{Math.round(
                                        product.discountPercentage > 0 &&
                                        product.discountPercentage < 100
                                            ? product.price / (1 - product.discountPercentage / 100)
                                            : product.price
                                    ).toLocaleString("en-IN")}
                                </span>

                                <span className="discount">
                                    {Math.round(product.discountPercentage)}% OFF
                                </span>

                            </div>

                            <p className="home-product-description">
                                {product.description}
                            </p>

                            <button
                                className="home-product-btn"
                                onClick={() =>
                                    navigate(`/product/${product._id}`)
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

export default HomeProducts;
