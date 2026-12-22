export default function Counter ({increment,decrement,reset,count }:any) {
    return (
        <div className="mt-3">
            <p className="text-lg text-center w-[200px] p-4 bg-gray-300 rounded-md">{count}</p>
            <button className="py-1.5 px-4 rounded-lg bg-gray-200" onClick={increment}>Add+</button>
            <button className="py-1.5 px-4 rounded-lg bg-gray-200 ms-2" onClick={decrement}>Dec-</button>
            <button className="py-1.5 px-4 rounded-lg bg-gray-200 ms-2" onClick={reset}>reset</button>
        </div>
    )
};