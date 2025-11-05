import React from "react";
import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    CardActions,
    Button,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function ArtCard({ art }) {
    return (
        <Card>
            <CardMedia component="img" height="200" image={art.image} alt={art.title} />
            <CardContent>
                <Typography variant="h6">{art.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                    {art.artist}
                </Typography>
                <Typography variant="subtitle1">₹{art.price}</Typography>
            </CardContent>
            <CardActions>
                <Button component={RouterLink} to={`/art/${art.id}`} size="small">
                    View
                </Button>
            </CardActions>
        </Card>
    );
}
