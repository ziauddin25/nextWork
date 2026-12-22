import { useContext } from "react"
import UserContext from "../day-2/context/UserContext"

export default function Profile () {
    const context = useContext(UserContext);
    if (!context) {
        return <p className="text-red-500">Error: Profile must be wrapped inside UserProvider!</p>;
    }
    const {user} = context;
    return (
        <div className="">
            <h3 className="">Welcome! {user?.name}</h3>
        </div>
    )
}; 