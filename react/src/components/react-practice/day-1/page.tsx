import Profile from "./Profile";
import Card from "./Card";
import { useState } from "react";
import Counter from "./Counter";
import ConditionalRendering from "./ConditionalRendering";
import SearchCards from "./SearchCards";

export default function page () {
    const userData = [
        {
            id: 1,
            name: 'Abul paker',
            age: 23,
            profession: 'backend developer'
        },
        {
            id: 2,
            name: 'josep',
            age: 24,
            profession: 'frontend developer'
        },
        {
            id: 3,
            name: 'john doe',
            age: 28,
            profession: 'backend developer'
        },
    ]

    const [count, setCount] = useState(0);

    function increment () {
        setCount((prev)=> prev+1)
    };

    function decrement () {
        if (count <= 0) return;
        setCount((prev)=> prev-1)
    }

    function reset () {
        setCount(0)
    }

    return (
        <div className="">
            <Profile name= 'abul kalam' profession="Frontend Developer" age = '23' />
            <Card cardData={userData} />
            <Counter increment={increment} decrement={decrement} reset={reset} count={count} />
            <ConditionalRendering />
            <SearchCards cardData={userData} />
        </div>
    )
}