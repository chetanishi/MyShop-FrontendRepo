
import { NavLink } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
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

        <NavLink to="/recipes" className="nav-link">
          Recipes
        </NavLink>
      </div>
    </nav>
  );
}

export default NavBar;
