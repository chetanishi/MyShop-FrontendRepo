
import "./Products.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    fetchLaptop,
    fetchPhones,
    fetchTablets,
    fetchMobile_Accessires
} from "./ElectronicsAPI";
import { useSearch } from "../context/SearchContext";


function Electronics() {

    const [mobiles, setMobiles] = useState([]);
    const [laptop, setLaptop] = useState([]);
    const [tablets, setTablets] = useState([]);
    const [mobile_acc, setMobile_acc] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const {searchQuery} = useSearch();

    useEffect(() => {

        const ElectronicAPI = async () => {
            setLoading(true);
            setError([]);

            const result = await Promise.allSettled([
               fetchPhones(),
               fetchLaptop(),
               fetchTablets(),
               fetchMobile_Accessires()
            ]);

            const [
                PhoneResult,
                LaptopResult,
                TabletResult,
                Mobile_AccResult
            ] = result;

            if (PhoneResult.status === "fulfilled") {
                setMobiles(PhoneResult.value.products);
            }
              // if api fails so else block handle it means it give error which api fail among multiple api
            else {
                setError((prev) => [...prev, "Mobile"]);
            }

            if (LaptopResult.status === "fulfilled") {
                setLaptop(LaptopResult.value.products);
            }
            else {
                setError((prev) => [...prev, "Laptop"]);
            }

            if (TabletResult.status === "fulfilled") {
                setTablets(TabletResult.value.products);
            }
            else {
                setError((prev) => [...prev, "Tablets"]);
            }

            if (Mobile_AccResult.status === "fulfilled") {
                setMobile_acc(Mobile_AccResult.value.products);
            }
            else {
                setError((prev) => [...prev, "Mobile_Acc"]);
            }

            setLoading(false);
        };

        ElectronicAPI();

    }, []);

    if (loading) {
        return (
            <h2 className="loading">
                Electronic Products Loading...
            </h2>
        );
    }

    const ElectronicProduct = [
         ...mobiles,
         ...laptop,
         ...tablets,
         ...mobile_acc
    ]

     const ElectronicSearchProduct = ElectronicProduct.filter((product) => (
         product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
         product.category.toLowerCase().includes(searchQuery.toLocaleString()) ||
         product.category.toLowerCase().includes(searchQuery.toLowerCase())
     ))

    return (
        <div className="products-container">

            {
                error.length > 0 && (
                    <p className="error-message">
                        Unable To Loads : {error.join(", ")}
                    </p>
                )
            }

            {/* Mobile Section */}
            <h2 className="products-heading">Electronics Products</h2>

            <div className="products-grid">
                {
                    ElectronicSearchProduct.length > 0 ? 
                    ElectronicSearchProduct.map((item) => {
                        return (
                            <div className="product-card" key={item.id} onClick={() => navigate(`/electronic/${item.id}`)}>

                                <img
                                    className="product-image"
                                    src={item.images[0]}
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
                        );
                    })  
                    : <h2>Product Not Found</h2>
                }
            </div>

        </div>
    );
}

export default Electronics;
