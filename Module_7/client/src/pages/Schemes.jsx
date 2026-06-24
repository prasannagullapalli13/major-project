import React, { useEffect, useState } from "react";
import { getSchemes, createScheme, deleteScheme } from "../services/schemeService";

export default function Schemes({refreshCounts}) {
  const [schemes, setSchemes] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const loadSchemes = async () => {
    const res = await getSchemes();
    setSchemes(res.data);
  };

  useEffect(() => {
    loadSchemes();
  }, []);

  const handleAdd = async () => {
    if (!name || !category) {
      alert("Please enter scheme name and category");
      refreshCounts();
      return;
    }

    await createScheme({
      name,
      category,
    });

    setName("");
    setCategory("");
    loadSchemes();
  };

  const handleDelete = async (id) => {
    await deleteScheme(id);
    loadSchemes();
    refreshCounts();
  };

  return (
    <div>
      <h2>Schemes</h2>

      {/* Add Scheme */}

      <input
        type="text"
        placeholder="Enter Scheme Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option value="Agriculture">Agriculture</option>
        <option value="Education">Education</option>
        <option value="Health">Health</option>
        <option value="Women & Child">Women & Child</option>
        <option value="Employment">Employment</option>
      </select>

      <button onClick={handleAdd}>Add</button>

      <br />
      <br />

      {/* Schemes Table */}

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Scheme Name</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {schemes.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.category}</td>
              <td>
                <button onClick={() => handleDelete(s._id)}>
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