import React, { useEffect, useState } from "react";
import {
  getComplaints,
  createComplaint,
  updateComplaint
} from "../services/complaintService";

export default function Complaints({ refreshCounts }) {
  const [complaints, setComplaints] = useState([]);
  const [text, setText] = useState("");

  const loadComplaints = async () => {
    const res = await getComplaints();
    setComplaints(res.data);
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleAdd = async () => {
    if (!text) return;

    await createComplaint({ text, status: "Pending" });
    setText("");
    loadComplaints();
    refreshCounts();
  };

  const handleStatus = async (id, status) => {
  await updateComplaint(id, {
    status: status
  });

  loadComplaints();
  refreshCounts();
};

  return (
    <div>
      <h2>Complaints</h2>

      {/* ADD */}
      <input
        type="text"
        placeholder="Enter complaint"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      {/* TABLE */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Complaint</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((c) => (
            <tr key={c._id}>
              <td>{c.text}</td>
              <td>{c.status}</td>
              <td>
                <button onClick={() => handleStatus(c._id, "Resolved")}>
                  Resolve
                </button>
                <button onClick={() => handleStatus(c._id, "Pending")}>
                  Pending
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}