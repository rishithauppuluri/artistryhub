import React from "react";
import { Typography, Box, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function NotFound() {
    return (
        <Box
            sx={{
                textAlign: "center",
                py: 10,
            }}
        >
            <Typography variant="h3" gutterBottom>
                404 - Page Not Found
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
                Oops! The page you’re looking for doesn’t exist.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/">
                Back to Home
            </Button>
        </Box>
    );
}
