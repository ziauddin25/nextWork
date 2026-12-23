import UserContext from "../day-2/context/UserContext";
import Dashboard from "./components/Dashboard";
import DataFetching from "./components/DataFetching";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";

export default function page () {
    return (
        // <UserContext>
        <>
            <DataFetching />
            <Navbar />
            <Profile />
            <Dashboard />
        </>
        // </UserContext>
    )
}