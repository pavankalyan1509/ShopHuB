import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider, RequireAuth } from "./AuthProvider";
import Home from "./Components/Home/Home";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Navbar from "./Components/Navbar/Navbar";
import Shop from "./Components/Shop/Shop";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import Products from "./Components/Products/Products";
import ProductDetail from "./Components/ProductDetail/ProductDetail";
import Login from "./Components/Login/Login";
import Signup from "./Components/Signup/Signup";
import ForgotPassword from "./Components/ForgotPassword/ForgotPassword";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <Home />
          </div>
        </RequireAuth>
      ),
    },
    {
      path: "/about",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <About />
          </div>
        </RequireAuth>
      ),
    },
    {
      path: "/contact",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <Contact />
          </div>
        </RequireAuth>
      ),
    },
    {
      path: "/products",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <Products />
          </div>
        </RequireAuth>
      ),
    },
    {
      path: "/products/:id",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <ProductDetail />
          </div>
        </RequireAuth>
      ),
    },
    {
      path: "/shop",
      element: (
        <RequireAuth>
          <div>
            <Navbar />
            <Shop />
          </div>
        </RequireAuth>
      ),
      children: [
        {
          path: "men",
          element: <Men />,
        },
        {
          path: "women",
          element: <Women />,
        },
        {
          path: "kids",
          element: <Kids />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword />,
    },
  ]);
  return (
    <AuthProvider>
      <div>
        <RouterProvider router={router} />
      </div>
    </AuthProvider>
  );
};

export default App;
