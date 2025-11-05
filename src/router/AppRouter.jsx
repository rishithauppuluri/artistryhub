import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Gallery from "../pages/Gallery";
import ArtDetails from "../pages/ArtDetails";
import About from "../pages/About";
import Cart from "../pages/Cart";
import ArtistForm from "../pages/ArtistForm";
import NotFound from "../pages/NotFound";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/art/:id" element={<ArtDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/collab" element={<ArtistForm />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
