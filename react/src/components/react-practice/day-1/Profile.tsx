export default function Profile ({name,age,profession}:any) {
    return (
        <div className="">
            <h2 className="">{name}</h2>
            <p className="">{age}</p>
            <p className="">{profession}</p>
        </div>
    )
};