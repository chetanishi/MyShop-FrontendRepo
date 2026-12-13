
import "./Products.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";


function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { searchQuery } = useSearch();


    // Filter products based on search query
    const filteredProducts = products.filter(
        (item) =>
            item.id !== 19 &&
            (
                item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.category.toLowerCase().includes(searchQuery.toLowerCase())
            )
    );

    console.log(filteredProducts.length);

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
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <h2 className="loading">Loading Products</h2>;
    }

    return (
        <>
            <div className="products-container">

                <h1 className="products-heading">
                    Our Products
                </h1>

                <div className="products-grid">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((item) => {

                            return (
                                <div
                                    className="product-card"
                                    key={item.id}
                                    onClick={() =>
                                        navigate(`/product/${item.id}`)
                                    }
                                >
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

                                      

                                        <button className="view-details-btn" >
                                            View Details
                                        </button>

                                    </div>
                                </div>
                            );

                        })

                    ) : (

                        <p className="no-products">
                            No products found.
                        </p>

                    )}

                </div>

            </div>
        </>
    );
}

export default Products;
