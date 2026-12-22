import { useState } from "react"

export default function Card ({cardData}:any) {
    const [search, setSearch] = useState('');
    const filterdCards = cardData.filter((item:any)=> {
        return item.name.toLowerCase().includes(search.toLowerCase())
    });
    return (
        <div className="mt-5 bg-gray-100 py-5 px-3 rounded-lg">
            <input type="text" className="py-2 px-4 mb-2 bg-gray-200 rounded-md" value={search} onChange={(e)=> setSearch(e.target.value)} placeholder="Search developer...." />
            {filterdCards.length > 0 ? 
                <div className="flex gap-4">
                    {filterdCards.map((item:any)=> (
                        <div className="p-4 bg-gray-200 rounded-md" key={item.id}>
                            <h4 className="">{item.name}</h4>
                            <p className="">{item.age}</p>
                            <p className="">{item.profession}</p>
                        </div>
                    ))}
                </div>    
            : <p className="">No Cards available!</p>
            }
        </div>
    )
};