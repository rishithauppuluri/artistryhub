import React from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Badge,
    Button,
    Box,
} from "@mui/material";
import {
    ShoppingCart,
    Brightness4,
    Brightness7,
} from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useThemeContext } from "../context/ThemeContext";

export default function Navbar() {
    const { cartItems } = useCart();
    const { darkMode, toggleTheme } = useThemeContext();

    // Total cart count
    const count = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return (
        <AppBar position="sticky" color="primary" elevation={2}>
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* Left side: Brand name */}
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/"
                    sx={{
                        color: "inherit",
                        textDecoration: "none",
                        fontWeight: "bold",
                        letterSpacing: 0.5,
                    }}
                >
                    ArtistryHub
                </Typography>

                {/* Middle navigation links */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                    <Typography
                        component={RouterLink}
                        to="/gallery"
                        sx={{ color: "inherit", textDecoration: "none" }}
                    >
                        Gallery
                    </Typography>

                    <Typography
                        component={RouterLink}
                        to="/collab"
                        sx={{ color: "inherit", textDecoration: "none" }}
                    >
                        Collaborate
                    </Typography>

                    <Typography
                        component={RouterLink}
                        to="/about"
                        sx={{ color: "inherit", textDecoration: "none" }}
                    >
                        About
                    </Typography>
                </Box>

                {/* Right side: actions */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    {/* Theme toggle */}
                    <IconButton color="inherit" onClick={toggleTheme}>
                        {darkMode ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>

                    {/* Cart icon with count */}
                    <IconButton component={RouterLink} to="/cart" color="inherit">
                        <Badge badgeContent={count} color="secondary">
                            <ShoppingCart />
                        </Badge>
                    </IconButton>

                    {/* Login button */}
                    <Button
                        variant="outlined"
                        color="inherit"
                        component={RouterLink}
                        to="/login"
                        sx={{
                            ml: 1,
                            borderColor: "white",
                            "&:hover": { borderColor: "white", backgroundColor: "rgba(255,255,255,0.1)" },
                        }}
                    >
                        Login
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
