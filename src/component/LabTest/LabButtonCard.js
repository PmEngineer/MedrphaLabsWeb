import React from "react";

export default function LabButtonCard() {
  const buttons = [
    { title: "Popular", color: "#007bff" },
    { title: "Nearby", color: "#28a745" },
    { title: "Top Rated", color: "#dc3545" },
    { title: "Affordable", color: "#ffc107" },
  ];

  return (
    <div className="my-4">
      <h4 className="fw-bold text-danger text-center mb-3 mt-4">
        Popular Tests
      </h4>
      <div className="d-flex flex-wrap gap-2 justify-content-center">
        {buttons.map((btn, i) => (
          <button
            key={i}
            className="btn text-white fw-semibold"
            style={{
              backgroundColor: btn.color,
              border: "2px solid red", // 🔹 red border added
              borderRadius: "8px",
              padding: "8px 20px",
            }}
          >
            {btn.title}
          </button>
        ))}
      </div>
    </div>
  );
}