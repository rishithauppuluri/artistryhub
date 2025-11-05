import React, { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { Snackbar, Alert } from "@mui/material";

// Create Context
const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useLocalStorage("cart", []);
    const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

    const showSnack = (message, severity = "success") => {
        setSnack({ open: true, message, severity });
    };

    const closeSnack = (_, reason) => {
        if (reason === "clickaway") return;
        setSnack({ ...snack, open: false });
    };

    // ➕ Add item
    const addToCart = (item) => {
        setCartItems((prev) => {
            const exists = prev.find((p) => p.id === item.id);
            if (exists) {
                showSnack(`Updated quantity for "${item.title}" 🛒`, "info");
                return prev.map((p) =>
                    p.id === item.id ? { ...p, qty: p.qty + 1 } : p
                );
            }
            showSnack(`Added "${item.title}" to cart ✅`, "success");
            return [...prev, { ...item, qty: 1 }];
        });
    };

    // ❌ Remove item
    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((p) => p.id !== id));
        showSnack("Item removed from cart ❌", "error");
    };

    // 🧹 Clear cart
    const clearCart = () => {
        setCartItems([]);
        showSnack("Cart cleared 🧺", "warning");
    };

    // 💰 Total price
    const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, removeFromCart, clearCart, total }}
        >
            {children}

            {/* Snackbar Notification */}
            <Snackbar
                open={snack.open}
                autoHideDuration={2500}
                onClose={closeSnack}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={closeSnack}
                    severity={snack.severity}
                    sx={{ width: "100%" }}
                >
                    {snack.message}
                </Alert>
            </Snackbar>
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
