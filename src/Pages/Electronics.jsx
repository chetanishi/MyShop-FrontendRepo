
import "./Products.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    fetchLaptop,
    fetchPhones,
    fetchTablets,
    fetchMobile_Accessires
} from "./ElectronicsAPI";


function Electronics() {

    const [mobiles, setMobiles] = useState([]);
    const [laptop, setLaptop] = useState([]);
    const [tablets, setTablets] = useState([]);
    const [mobile_acc, setMobile_acc] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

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
            <h2 className="products-heading">Mobile</h2>

            <div className="products-grid">
                {
                    mobiles.map((item) => {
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

                                    <p className="product-price">
                                        Price : ${item.price}
                                    </p>

                                </div>
                            </div>
                        );
                    })
                }
            </div>

            {/* Laptop Section */}
            <h2 className="products-heading">Laptop</h2>

            <div className="products-grid">
                {
                    laptop.map((item) => {
                        return (
                            <div className="product-card" key={item.id} onClick={() => navigate(`/elctronic/${item.id}`)}>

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

                                    <p className="product-price">
                                        Price : ${item.price}
                                    </p>

                                </div>
                            </div>
                        );
                    })
                }
            </div>

            {/* Tablet Section */}
            <h2 className="products-heading">Tablet</h2>

            <div className="products-grid">
                {
                    tablets.map((item) => {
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

                                    <p className="product-price">
                                        Price : ${item.price}
                                    </p>

                                </div>
                            </div>
                        );
                    })
                }
            </div>

            {/* Mobile Accessories Section */}
            <h2 className="products-heading">Mobile Accessories</h2>

            <div className="products-grid">
                {
                    mobile_acc.map((item) => {
                        return (
                            <div className="product-card" key={item.id} onClick={() => navigate(`/electronic/${item.id}`)} >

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

                                    <p className="product-price">
                                        Price : ${item.price}
                                    </p>

                                </div>
                            </div>
                        );
                    })
                }
            </div>

        </div>
    );
}

export default Electronics;
