import React from "react";
import { Typography, Container, Box } from "@mui/material";

export default function About() {
    return (
        <Container>
            <Box sx={{ my: 5 }}>
                <Typography variant="h4" gutterBottom>
                    About ArtistryHub
                </Typography>
                <Typography variant="body1" paragraph>
                    ArtistryHub is an online collaborative art gallery designed to
                    empower local and emerging artists. We aim to bridge the gap
                    between creativity and commerce by allowing artists to showcase
                    and sell their masterpieces directly to art lovers.
                </Typography>
                <Typography variant="body1" paragraph>
                    Each artwork on this platform carries a unique story — an
                    expression of emotion, imagination, and innovation. By purchasing
                    from ArtistryHub, you not only bring art into your life but also
                    support the dreams of creators around the world.
                </Typography>
            </Box>
        </Container>
    );
}
