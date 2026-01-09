function UserList({ user }) {

  const users = [
    { id: 1, name: "Amit", age: 22 },
    { id: 2, name: "Neha", age: 21 },
    { id: 3, name: "Rahul", age: 23 }
  ];
  
  return (
    <div className = "content">
      <h2>Rendered User List</h2>
      {users.map((user) => (
        <p key={user.id}>
          My name is {user.name} and I am {user.age} years old.
        </p>
      ))}
    </div>
  );
}

export default UserList;

