export default function ProfileCard({Name, Age, Bio}){
    return (
        <div className="card">
            <p className="line">Name: {Name}</p>
            <p className="line">Age: {Age}</p>
            <p className="line">Bio: {Bio}</p>
        </div>
    )
}