// src/context/ThemeContext.jsx
import React, { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const ThemeContext = createContext();

export const ThemeProviderContext = ({ children }) => {
    const [darkMode, setDarkMode] = useLocalStorage("theme_dark", false);

    const toggleTheme = () => setDarkMode(prev => !prev);

    // memoize theme so it's not recreated on every render unnecessarily
    const theme = useMemo(() => createTheme({
        palette: {
            mode: darkMode ? "dark" : "light",
            primary: { main: darkMode ? "#ab47bc" : "#7b1fa2" },
            background: {
                default: darkMode ? "#121212" : "#fafafa",
                paper: darkMode ? "#1e1e1e" : "#ffffff",
            }
        }
    }), [darkMode]);

    return (
        <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
            <ThemeProvider theme={theme}>
                {/* CssBaseline applies background and text colors from the theme */}
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ThemeContext.Provider>
    );
};

export const useThemeContext = () => useContext(ThemeContext);
