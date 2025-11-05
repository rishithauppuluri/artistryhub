import React from "react";
import {
    Typography,
    Button,
    Box,
    Divider,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const { cartItems, removeFromCart, clearCart, total } = useCart();

    if (cartItems.length === 0)
        return (
            <Typography variant="h6" sx={{ mt: 5, textAlign: "center" }}>
                Your cart is empty 🛒
            </Typography>
        );

    return (
        <Box sx={{ maxWidth: 700, mx: "auto", mt: 5 }}>
            <Typography variant="h4" gutterBottom>
                Your Cart
            </Typography>
            <List>
                {cartItems.map((item) => (
                    <ListItem
                        key={item.id}
                        secondaryAction={
                            <Button color="error" onClick={() => removeFromCart(item.id)}>
                                Remove
                            </Button>
                        }
                    >
                        <ListItemText
                            primary={`${item.title} (x${item.qty})`}
                            secondary={`₹${item.price * item.qty}`}
                        />
                    </ListItem>
                ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6">Total: ₹{total}</Typography>
            <Box sx={{ mt: 3 }}>
                <Button
                    variant="contained"
                    color="primary"
                    sx={{ mr: 2 }}
                    onClick={() => alert("Checkout process not implemented yet")}
                >
                    Checkout
                </Button>
                <Button color="error" onClick={clearCart}>
                    Clear Cart
                </Button>
            </Box>
        </Box>
    );
}
