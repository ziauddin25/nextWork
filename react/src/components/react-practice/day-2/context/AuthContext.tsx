import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function authProvider ({children}:any) {
    const [user, setUser] = useState(null);
    const logIn = (userData:any) => setUser(userData);
    const logOut = ()=> setUser(null);

    return (
        <AuthContext value={{user, logIn, logOut}}>
            {children}
        </AuthContext>
    )
};


//custom hooks.

export function useAuth () {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }

    return context;
};
