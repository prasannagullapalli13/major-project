import React, { useState } from "react";

function ManageSchemes() {
  const [schemeName, setSchemeName] = useState("");

  const [schemes, setSchemes] = useState([
    { id: 1, name: "Farmer Support Scheme" },
    { id: 2, name: "Women Welfare Scheme" },
  ]);

  const addScheme = () => {
    if (!schemeName.trim()) return;

    const newScheme = {
      id: Date.now(),
      name: schemeName,
    };

    setSchemes([...schemes, newScheme]);
    setSchemeName("");
  };

  const deleteScheme = (id) => {
    setSchemes(schemes.filter((scheme) => scheme.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Schemes</h1>

      <input
        type="text"
        placeholder="Enter Scheme Name"
        value={schemeName}
        onChange={(e) => setSchemeName(e.target.value)}
      />

      <button onClick={addScheme}>
        Add Scheme
      </button>

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Scheme Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {schemes.map((scheme) => (
            <tr key={scheme.id}>
              <td>{scheme.id}</td>
              <td>{scheme.name}</td>
              <td>
                <button onClick={() => deleteScheme(scheme.id)}>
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

export default ManageSchemes;