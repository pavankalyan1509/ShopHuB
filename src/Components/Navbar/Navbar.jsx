import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthProvider";
import "./Navbar.css";

const items = [
  { label: "HOME", to: "/", end: true },
  { label: "ABOUT", to: "/about" },
  { label: "CONTACT", to: "/contact" },
  { label: "PRODUCTS", to: "/products" },
  { label: "SHOP", to: "/shop" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="site-navbar">
      <div className="navbar-inner">
        <NavLink to="/" end className="brand">
          ShopHuB
        </NavLink>

        <nav className="nav-links">
          {items.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}

          {!user && (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                LOGIN
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                SIGNUP
              </NavLink>
            </>
          )}

          {user && (
            <>
              <span className="nav-user">Hi, {user.email.split("@")[0]}</span>
              <button
                type="button"
                className="nav-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
