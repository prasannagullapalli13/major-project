import React, { useState } from "react";

function ManageUsers() {
  const [users, setUsers] = useState([
    {
      _id: 1,
      name: "Ramesh",
      email: "ramesh@gmail.com",
      role: "Citizen",
    },
    {
      _id: 2,
      name: "Suresh",
      email: "suresh@gmail.com",
      role: "Admin",
    },
  ]);

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Users</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => deleteUser(user._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageUsers;