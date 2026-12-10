import { useState, useEffect } from "react";

function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users") //jsonplaceholder is a free online REST API that you can use whenever you need some fake data. It can be used for testing and prototyping.
            .then(response => response.json())
            .then(data => {
                setUsers(data);
            });

    }, []); //run only once when the component mounts that Y its empty array

    return (
        <div>
            <h2>Users</h2>

            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Users;