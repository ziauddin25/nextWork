import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(undefined);

export function themeProvider ({children}:any) {
    const [theme, setTheme] = useState('light');

    function toogleTheme () {
        setTheme((prev)=> prev === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext value={{theme, toogleTheme}}>
            {children}
        </ThemeContext>
    )
};

// custom hook.
function useTheme () {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        return {theme: 'light', toogleTheme: () => {} };
    }

    return context;
}