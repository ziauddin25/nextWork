import { createContext, useState } from "react";

export const UserContext = createContext<any>(null);

export default function UserProvider ({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState({
        name: 'Zia uddin',
        email: 'iziauddin@gmail.com',
        role: 'frontend developer'
    });

    return (
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )
};

// export function useData () {

// }