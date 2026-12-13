
import { useEffect, useState } from "react";
import {
    menCloth,
    womenCloth,
    womenTops,
    mensShoes,
    womensShoes
} from "./FashionsAPI";
import { useNavigate } from "react-router-dom";
import { useSearch } from "../context/SearchContext";

function Fashions() {

    const [men, setMen] = useState([]);
    const [women, setWomen] = useState([]);
    const [dress, setDress] = useState([]);
    const [menShoes, setMenShoes] = useState([]);
    const [womenShoes, setWomenShoes] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState([]);
    const navigate = useNavigate();

    const {searchQuery} =useSearch();

    useEffect(() => {

        const FashionData = async () => {

            try {

                const result = await Promise.allSettled([
                    menCloth(),
                    womenCloth(),
                    womenTops(),
                    mensShoes(),
                    womensShoes()
                ]);

                const [
                    mCloth,
                    wCloth,
                    wTops,
                    mShoes,
                    wShoes
                ] = result;

                const errors = [];

                if (mCloth.status === "fulfilled") {
                    setMen(mCloth.value.products);
                } else {
                    errors.push("Men's Clothing");
                }

                if (wCloth.status === "fulfilled") {
                    setWomen(wCloth.value.products);
                } else {
                    errors.push("Women's Clothing");
                }

                if (wTops.status === "fulfilled") {
                    setDress(wTops.value.products);
                } else {
                    errors.push("Women's Tops");
                }

                if (mShoes.status === "fulfilled") {
                    setMenShoes(mShoes.value.products);
                } else {
                    errors.push("Men's Shoes");
                }

                if (wShoes.status === "fulfilled") {
                    setWomenShoes(wShoes.value.products);
                } else {
                    errors.push("Women's Shoes");
                }

                setError(errors);

            } catch (err) {

                console.error("Error fetching fashion data:", err);
                setError(["Unable to load fashion products"]);

            } finally {

                setLoading(false);

            }
        };

        FashionData();

    }, []);

    // Loading
    if (loading) {
        return <h2 className="loading">Loading Fashion Products...</h2>;
    }

    // Combine all fashion products
    const fashionProducts = [
        ...men,
        ...women,
        ...dress,
        ...menShoes,
        ...womenShoes
    ];

    const searchFashionProduct = fashionProducts.filter((item) => (
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    ))

    return (

        <div className="products-container">

            <h1 className="products-heading">
                Fashion Collection
            </h1>

            {/* Error Message */}
            {error.length > 0 && (
                <div className="error-message">
                    <p>Some categories could not be loaded:</p>

                    {error.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                </div>
            )}

            {/* Products Grid */}
            <div className="products-grid">


              {
                 searchFashionProduct.length > 0  
                 ?    searchFashionProduct.map((item) => (

                    <div className="product-card" key={item.id} onClick={() => navigate(`/fashion/${item.id}`)}>

                        {/* Product Image */}
                        <img
                            src={item.images?.[0] || item.thumbnail}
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


                            <button className="view-details-btn">
                                View Details
                            </button>

                        </div>

                    </div>

                ))
                  : <h2>Product Not Found</h2>
              }

            </div>

        </div>
    );
}

export default Fashions;
