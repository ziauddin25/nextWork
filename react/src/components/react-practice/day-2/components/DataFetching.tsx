import { useEffect, useState } from "react"

export default function DataFetching() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(true);
    const [loading, setLoading] = useState(null);

    useEffect(()=> {
        async function dataCalling() {
            try {
                const res = await fetch('https://jsonplaceholder.typicode.com/users');

                if (!res.ok) {
                    throw new Error('data fetching failed!')
                }

                const data = await res.json();

                console.log('data', data);
                
                setUsers(data);
            } catch (error) {
                setError(error.message);
            } finally{
                setLoading(false)
            }
        };

        dataCalling();

    }, []);

    // if (loading) return <p className="">data loading.....</p>
    // if(error) return <p className="">{error}</p>
    
    return (
        <div className="mt-5 bg-gray-100 py-5 px-3 rounded-lg grid grid-cols-5 gap-4">
            {users.map((item)=> (
                <div className="p-4 bg-gray-200 rounded-md" key={item.id}>
                    <h5 className="">{item.name}</h5>
                    <p className="">{item.email}</p>
                    <a href={item.id} className="">{item.website}</a>
                </div>
            ))}
        </div>
    )
};