import React, { useState, useEffect } from "react";
import {
    Grid,
    Card,
    CardMedia,
    CardContent,
    Typography,
    Button,
    TextField,
    MenuItem,
    Box,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import * as artService from "../services/artService";

export default function Gallery() {
    // Fetch default artworks (from data/artworks.json)
    const { data, loading, error } = useFetch(artService.fetchArtworks, []);

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [displayData, setDisplayData] = useState([]);

    // Load artworks from API + local artist submissions
    useEffect(() => {
        if (data) {
            const localArtworks = JSON.parse(
                localStorage.getItem("artist_submissions") || "[]"
            );
            setDisplayData([...data, ...localArtworks]);
        }
    }, [data]);

    // 🔍 Filter + Sort logic
    const filtered = displayData
        .filter(
            (item) =>
                item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.artist.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === "price") return a.price - b.price;
            if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
            return 0;
        });

    if (loading) return <div>Loading artworks...</div>;
    if (error) return <div>Error: {error.message}</div>;

    return (
        <Box sx={{ mt: 3 }}>
            <Typography variant="h4" gutterBottom>
                Art Gallery 🎨
            </Typography>

            {/* 🔍 Search + Filter Controls */}
            <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
                <TextField
                    label="Search by title or artist"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    sx={{ flexGrow: 1, minWidth: 200 }}
                />
                <TextField
                    label="Sort by"
                    select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    sx={{ minWidth: 150 }}
                >
                    <MenuItem value="">None</MenuItem>
                    <MenuItem value="price">Price</MenuItem>
                    <MenuItem value="rating">Rating</MenuItem>
                </TextField>
            </Box>

            {/* 🎨 Artworks Grid */}
            <Grid container spacing={3}>
                {filtered.map((art) => (
                    <Grid item xs={12} sm={6} md={4} key={art.id}>
                        <Card sx={{ position: "relative" }}>
                            {/* 🖼️ Artwork image */}
                            <CardMedia
                                component="img"
                                height="200"
                                image={art.image}
                                alt={art.title}
                                sx={{ objectFit: "cover" }}
                            />

                            {/* 🧾 Artwork details */}
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    {art.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {art.artist}
                                </Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    ₹{art.price}
                                </Typography>

                                <Button
                                    component={RouterLink}
                                    to={`/art/${art.id}`}
                                    size="small"
                                    variant="outlined"
                                    sx={{ mt: 1 }}
                                >
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* No results fallback */}
            {filtered.length === 0 && (
                <Typography
                    variant="body1"
                    sx={{ mt: 5, textAlign: "center", color: "text.secondary" }}
                >
                    No artworks found. Try a different search or add your own in the
                    collaboration form.
                </Typography>
            )}
        </Box>
    );
}
