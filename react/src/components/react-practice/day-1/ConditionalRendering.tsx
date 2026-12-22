import { useState } from "react"

export default function ConditionalRendering () {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    return (
        <div className="">
            <p className="">{isLoggedIn? 'Welcome!' : 'Please log in!'}</p>
            <button className="py-1.5 px-4 rounded-lg bg-gray-200" onClick={()=> setIsLoggedIn(!isLoggedIn)}>{isLoggedIn ? 'Log out': 'Log In'}</button>
        </div>
    )
}