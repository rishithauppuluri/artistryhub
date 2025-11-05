import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRouter from "./router/AppRouter";
import { Container } from "@mui/material";

export default function App() {
  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4, mb: 4 }}>
        <AppRouter />
      </Container>
      <Footer />
    </>
  );
}
