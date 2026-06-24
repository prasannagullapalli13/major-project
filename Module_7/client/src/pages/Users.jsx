import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userService";

export default function Users({ refreshCounts }) {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);

    loadUsers();        // refresh table
    refreshCounts();    // update dashboard count
  };

  return (
    <div>
      <h2 style={{ color: "#1565c0" }}>Users</h2>

      <table
        border="1"
        width="100%"
        style={{
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead style={{ background: "#e3f2fd" }}>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: "10px" }}>
                No users found
              </td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button
                    onClick={() => handleDelete(u._id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );}