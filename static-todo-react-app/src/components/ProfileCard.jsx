export default function ProfileCard({Name, Age, Bio}){
    return (
        <div>
            <p className="card">Name: {Name}</p>
            <p className="card">Age: {Age}</p>
            <p className="card">Bio: {Bio}</p>
        </div>
    )
}