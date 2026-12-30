import { Route, Routes } from "react-router-dom";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Electronics from "./Pages/Electronics";
import NavBar from "./NavBar";
import ProductDetails from "./Pages/ProductDetails";
import ElectronicsDetails from "./Pages/ElectronicsDetails";
import Fashions from "./Pages/Fashions";
import FashionDetails from "./Pages/FashionDetails";
import Cart from "./Pages/Cart";
// import ScrollToTop from "./ScrollBtn/ScrollToTop";
import Auth from "./Auth";
import ProtectedRoute from "./context/ProtectedRoute";
import ChatBot from "./components/ChatBot/ChatBot";
import Footer from "./footer";

function App() {
    return (
        <>
            <NavBar />

            <Routes>
                <Route path="/login" element={<Auth />} />

                {/* Protected Pages */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetails />} />

                    <Route path="/electronics" element={<Electronics />} />
                    <Route path="/electronic/:id" element={<ElectronicsDetails />} />

                    <Route path="/fashions" element={<Fashions />} />
                    <Route path="/fashion/:id" element={<FashionDetails />} />

                    <Route path="/cart" element={<Cart />} />
                </Route>
            </Routes>

               <ChatBot /> 
               <Footer />
        </>
    );
}

export default App;