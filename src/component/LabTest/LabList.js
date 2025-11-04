import React, { useEffect, useState } from "react";
import LabCard from "./LabCard";

export default function LabList() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://www.online-tech.in/api/Lab");
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const data = await response.json();
        console.log("✅ Labs fetched:", data);

        const labsWithImages = data.map((lab) => {
          console.log("Lab Image Fetched", lab.lab_image);

          let imageUrl = "";

          if (lab.lab_image && lab.lab_image.trim() !== "") {
            const cleanName = lab.lab_image.trim().replace(/\s/g, "%20");
            imageUrl = `https://www.online-tech.in/LabImage/${cleanName}`;
          } else {
            imageUrl =
              "https://placehold.co/400x250?text=No+Image+Available&font=roboto";
          }

          console.log("🖼️ Final Image URL:", imageUrl);

          return {
            id: lab.id,
            name: lab.lab_name || "Unnamed Lab",
            email: lab.email || "N/A",
            location: lab.description || "No description available.",
            image: imageUrl,
          };
        });

        setLabs(labsWithImages);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setError("⚠️ Failed to fetch labs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchLabs();
  }, []);

  if (loading)
    return <p className="text-center text-muted my-5">Loading labs...</p>;
  if (error) return <p className="text-center text-danger my-5">{error}</p>;

  return (
    <div className="container my-4">
      <h4 className="fw-bold mb-4 text-primary">🧪 Available Labs</h4>
      <div className="row g-4">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <LabCard lab={lab} />
          </div>
        ))}
      </div>
    </div>
  );
}
