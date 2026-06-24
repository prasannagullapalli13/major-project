import React, { useState } from "react";

function ManageComplaints() {
  const [complaints, setComplaints] = useState([
    {
      id: 1,
      user: "Ramesh",
      issue: "Scheme not approved",
      status: "Pending",
    },
    {
      id: 2,
      user: "Suresh",
      issue: "Payment delay",
      status: "Pending",
    },
  ]);

  const resolveComplaint = (id) => {
    setComplaints(
      complaints.map((c) =>
        c.id === id ? { ...c, status: "Resolved" } : c
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Complaints</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>User</th>
            <th>Issue</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td>{c.user}</td>
              <td>{c.issue}</td>
              <td>{c.status}</td>
              <td>
                <button onClick={() => resolveComplaint(c.id)}>
                  Resolve
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageComplaints;