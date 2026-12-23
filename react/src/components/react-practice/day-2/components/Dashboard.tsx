import { useWindowWidth } from "../hooks/UseWindowWidth"

export default function Dashboard () {
    const width = useWindowWidth();
    return (
        <div className="">
            <h2 className="">Welcome to dashboard!</h2>
            <p className="">Window width: {width}px</p>
        </div>
    )
};