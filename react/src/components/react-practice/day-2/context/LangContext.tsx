import { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider ({chidlren}:any) {
    const [lng, setLng] = useState('en');

    function toogleLng () {
        setLng((prev)=> prev === 'bn' ? 'en' : 'bn');
    }

    return (
        <LanguageContext value={{lng, toogleLng}}>
            {chidlren}
        </LanguageContext>
    )
};


//custom hooks:

export function useLanguage () {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage must be used inside AuthProvider')
    }

    return context;
};