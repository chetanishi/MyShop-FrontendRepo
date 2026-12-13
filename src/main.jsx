import {BrowserRouter} from "react-router-dom"
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { SearchProvider } from "./context/SearchContext.jsx"
import { CartProvider } from "./context/CartContext.jsx"
import { AuthProvider } from "./context/AuthContext.jsx"

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter> 
    <AuthProvider>
    <SearchProvider>
    <CartProvider>
         <App />
    </CartProvider>
    </SearchProvider>
    </AuthProvider>
 </BrowserRouter>,
)
