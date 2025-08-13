import { createContext, useState } from "react";

// Create a ThemeContext using createContext()
export const ThemeContext = createContext(null);

// Define and export a ThemeProvider that will manage theme state
export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("light");

    return (
        <ThemeContext value={{theme, setTheme}}>
            {children}
        </ThemeContext>
    );
}