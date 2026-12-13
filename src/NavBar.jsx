
import { NavLink, useNavigate } from "react-router-dom";
import "./NavBar.css";
import { useSearch } from "./context/SearchContext";
import { useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";

function NavBar() {

  const { searchQuery, setSearchQuery } = useSearch();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const {isAuthenticated,logout}=useAuth();

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        MyShop
      </NavLink>

      <div className="nav-links">
        <NavLink to="/products" className="nav-link">
          Products
        </NavLink>

        <NavLink to="/electronics" className="nav-link">
          Electronics
        </NavLink>

        <NavLink to="/fashions" className="nav-link">
          Fashions
        </NavLink>

         {isAuthenticated ? (
          <NavLink onClick={logout} className="nav-link" >
            Logout
          </NavLink>
        ) : (
          <NavLink to="/login" className={"nav-link"}>
            Login
          </NavLink>
        )}

        <input type="text"  className="navbar-search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search Product" />

        <button
          className="cart-icon"
          onClick={() => navigate("/cart")}
        >
          🛒 Cart ({cartCount})
        </button>

      </div>
    </nav>
  );
}

export default NavBar;
