import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Electronics from "./Pages/Electronics";
import Recipes from "./Pages/Recipes";
import NavBar from "./NavBar";
import ProductDetails from "./Pages/ProductDetails";
import ElectronicsDetails from "./Pages/ElectronicsDetails";



function App()
{

  return(
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/product/:id" element={<ProductDetails/>} />

        <Route path="/electronics" element={<Electronics/>} />
        <Route path="/electronic/:id" element={<ElectronicsDetails/>} />

        <Route path="/recipes" element={<Recipes/>} />
      </Routes>
    </>
  )
}

export default App;