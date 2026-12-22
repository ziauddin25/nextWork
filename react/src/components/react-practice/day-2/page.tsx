import UserContext from "../day-2/context/UserContext";
import DataFetching from "./DataFetching";
import Navbar from "./Navbar";
import Profile from "./Profile";

export default function page () {
    return (
        <UserContext>
            <DataFetching />
            <Navbar />
            <Profile />
        </UserContext>
    )
}