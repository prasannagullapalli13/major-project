import React from "react";
function Categories() {
  const categories = [
    "Education",
    "Health",
    "Agriculture",
    "Women Welfare",
    "Employment",
    "Pension"
  ];

  return (
    <div>
      <h1>Scheme Categories</h1>

      {categories.map((cat, index) => (
        <div key={index}>
          <h3>{cat}</h3>
        </div>
      ))}
    </div>
  );
}

export default Categories;