import React from "react";
import { useParams } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import { useCart } from "../context/CartContext";
import useFetch from "../hooks/useFetch";
import * as artService from "../services/artService";

export default function ArtDetails() {
    const { id } = useParams();
    const { data: art, loading, error } = useFetch(() => artService.fetchArtworkById(id), [id]);
    const { addToCart } = useCart();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <div>
            <img src={art.image} alt={art.title} style={{ width: "100%", maxWidth: "600px" }} />
            <Typography variant="h4">{art.title}</Typography>
            <Typography variant="subtitle1">By {art.artist}</Typography>
            <Typography variant="body1" sx={{ my: 2 }}>
                {art.description}
            </Typography>
            <Typography variant="h6">₹{art.price}</Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={() => addToCart(art)}>
                Add to Cart
            </Button>
        </div>
    );
}
