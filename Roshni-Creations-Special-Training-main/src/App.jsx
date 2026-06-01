// eslint-disable-next-line no-unused-vars
import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";

import Products from "./pages/ProductsPage/Products";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:category" element={<Products />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
