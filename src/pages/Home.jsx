import React from "react";
import { Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Home() {
    return (
        <Box
            sx={{
                textAlign: "center",
                py: 10,
                background:
                    "linear-gradient(135deg, #d9a7c7 0%, #fffcdc 100%)",
                borderRadius: 2,
            }}
        >
            <Typography variant="h3" gutterBottom>
                Welcome to ArtistryHub 🎨
            </Typography>
            <Typography variant="h6" sx={{ mb: 3 }}>
                Discover unique artworks and support talented artists.
            </Typography>
            <Button
                variant="contained"
                size="large"
                component={RouterLink}
                to="/gallery"
                sx={{ px: 4, py: 1.5, backgroundColor: "#7b1fa2" }}
            >
                Explore Gallery
            </Button>
        </Box>
    );
}
