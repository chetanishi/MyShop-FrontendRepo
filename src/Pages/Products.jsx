import "./Products.css";
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((response) => {
                return response.json();
            })
            .then((data) => {
                setProducts(data.products);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error Fetching Products: ", error);
            });

    }, []);

    if (loading) {
        return <h2 className="loading">Loading Products</h2>;
    }

    return (
        <>
            <div className="products-container">
                <h1 className="products-heading">Our Products</h1>

                <div className="products-grid">
                    {
                        products.filter((item) => item.id !== 19).map((item) => {
                            return (
                                <div className="product-card" key={item.id} onClick={() => navigate(`/product/${item.id}`)}>
                                    <img
                                        className="product-image"
                                        src={item.images[0]}
                                        alt={item.title}
                                    />

                                    <div className="product-info">
                                        <p className="product-title">
                                            Title : {item.title}
                                        </p>

                                        <p className="product-description">
                                            Description : {item.description}
                                        </p>

                                        <p className="product-category">
                                            Category : {item.category}
                                        </p>

                                        <p className="product-price">
                                            Price : ${item.price}
                                        </p>

                                         <button className="view-details-btn">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
        </>
    );
}

export default Products;
