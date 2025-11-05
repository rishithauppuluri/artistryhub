import React, { useState, useEffect } from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Card,
    CardMedia,
    CardContent,
} from "@mui/material";

export default function ArtistForm() {
    const [artwork, setArtwork] = useState({
        title: "",
        artist: "",
        price: "",
        description: "",
        image: "",
    });

    const [preview, setPreview] = useState(null);
    const [artworks, setArtworks] = useState([]);

    // Load previously added artworks from localStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("artist_submissions") || "[]");
        setArtworks(saved);
    }, []);

    // Handle input
    const handleChange = (e) => {
        const { name, value } = e.target;
        setArtwork({ ...artwork, [name]: value });
    };

    // Simulate image upload (base64)
    const handleImage = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
            setArtwork((prev) => ({ ...prev, image: reader.result }));
        };
        if (file) reader.readAsDataURL(file);
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        const newArtworks = [
            ...artworks,
            { ...artwork, id: Date.now(), price: parseInt(artwork.price) },
        ];
        localStorage.setItem("artist_submissions", JSON.stringify(newArtworks));
        setArtworks(newArtworks);
        alert("Artwork submitted successfully! ✅");
        setArtwork({ title: "", artist: "", price: "", description: "", image: "" });
        setPreview(null);
    };

    return (
        <Box sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Artist Collaboration 🎨
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
                Submit your artwork below — it’ll appear in the Gallery instantly!
            </Typography>

            <form onSubmit={handleSubmit}>
                <TextField
                    label="Title"
                    name="title"
                    value={artwork.title}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                />
                <TextField
                    label="Artist Name"
                    name="artist"
                    value={artwork.artist}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                />
                <TextField
                    label="Price (₹)"
                    name="price"
                    type="number"
                    value={artwork.price}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                />
                <TextField
                    label="Description"
                    name="description"
                    value={artwork.description}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    fullWidth
                    sx={{ mb: 2 }}
                />
                <Button variant="outlined" component="label" sx={{ mb: 2 }}>
                    Upload Image
                    <input type="file" hidden accept="image/*" onChange={handleImage} />
                </Button>

                {preview && (
                    <Card sx={{ maxWidth: 300, mb: 2 }}>
                        <CardMedia component="img" height="200" image={preview} />
                        <CardContent>
                            <Typography variant="subtitle1">{artwork.title}</Typography>
                        </CardContent>
                    </Card>
                )}

                <Button type="submit" variant="contained">
                    Submit Artwork
                </Button>
            </form>
        </Box>
    );
}
