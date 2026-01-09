
function UserCard(props) {
    const {name,age,city} = props;

    return (
        <div className ="content">
        <h2>Passing data via props</h2>
         <p>My name is {name}.</p>
         <p>My age is {age}.</p>
         <p>I live in {city}.</p>

        </div> 
    );
}

export default UserCard;