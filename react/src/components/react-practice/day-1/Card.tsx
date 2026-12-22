export default function Card ({cardData}:any) {
    return (
        <div className="mt-5 bg-gray-100 py-5 px-3 rounded-lg flex gap-4">
            {cardData.map((item:any)=> (
                <div className="p-4 bg-gray-200 rounded-md" key={item.id}>
                    <h4 className="">{item.name}</h4>
                    <p className="">{item.age}</p>
                    <p className="">{item.profession}</p>
                </div>
            ))}
        </div>
    )
};