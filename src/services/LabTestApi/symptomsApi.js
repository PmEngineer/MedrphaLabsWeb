import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LabSymptoms() {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch symptoms dynamically
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch(
          "https://www.online-tech.in/api/Lab/GetAllSymptoms"
        );
        if (!response.ok) throw new Error("Failed to fetch symptoms");

        const data = await response.json();
        setSymptoms(data.filter((item) => item.isActive)); // ✅ fixed key name
      } catch (err) {
        console.error("Error fetching symptoms:", err);
        setError("Failed to load symptoms");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading)
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading symptoms...</p>
      </div>
    );

  if (error)
    return <div className="text-danger text-center py-5">{error}</div>;

  return (
    <div className="container py-4">
      <h4 className="text-center mb-4 fw-semibold">Lab Symptoms</h4>

      <div className="row g-3 justify-content-center">
        {symptoms.length === 0 ? (
          <div className="text-center text-muted">No symptoms found.</div>
        ) : (
          symptoms.map((item) => {
            // ✅ Correct template literal for image URL
            const imageUrl = `https://www.online-tech.in/SymptomsImage/${item.symptoms_Image}`;

            return (
              <div key={item.id} className="col-4 col-sm-3 col-md-2">
                <div
                  className="card text-center shadow-sm border-0"
                  style={{
                    borderRadius: "14px",
                    height: "150px",
                    width: "100%",
                    background:
                      "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 16px rgba(0, 0, 0, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 8px rgba(0, 0, 0, 0.1)";
                  }}
                >
                  <div className="p-2">
                    <img
                      src={imageUrl}
                      alt={item.name}
                      className="img-fluid"
                      style={{
                        height: "65px",
                        width: "65px",
                        objectFit: "contain",
                        margin: "0 auto",
                        borderRadius: "10px",
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/65?text=No+Image";
                      }}
                    />
                  </div>
                  <div className="card-body py-1">
                    <small
                      className="card-title fw-medium"
                      style={{ color: "#333" }}
                    >
                      {item.name}
                    </small>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
