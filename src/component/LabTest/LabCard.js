import { Link } from "react-router-dom";

export default function LabCard({ lab }) {
  return (
    <div
      className="card border-0 shadow-sm hover-card"
      style={{
        width: "18rem",
        borderRadius: "16px",
        transition: "all 0.3s ease",
        overflow: "hidden",
      }}
    >
      <img
        src={lab.image}
        alt={lab.name}
        className="card-img-top"
        style={{
          height: "180px",
          objectFit: "cover",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
        // ✅ fallback image
        onError={(e) => {
          e.target.onerror = null; // prevent infinite loop
          e.target.src =
            "https://placehold.co/400x250?text=Image+Not+Found&font=roboto";
        }}
      />

      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h6 className="fw-bold text-danger">{lab.name}</h6>
          <p
            className="text-muted small mb-3"
            style={{
              minHeight: "60px",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {lab.location.length > 100
              ? lab.location.slice(0, 100) + "..."
              : lab.location}
          </p>
        </div>

        <Link
          to={`/lab/${lab.labId}`}
          className="btn btn-primary btn-sm w-100 fw-semibold"
          style={{
            borderRadius: "10px",
            background: "linear-gradient(90deg, #007bff 0%, #00b4d8 100%)",
            border: "none",
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
