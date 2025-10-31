import  { useState } from "react";
import Slider from "react-slick";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaStar, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import home1 from "./assets/images/home1.avif";
import home2 from "./assets/images/home2.avif";
import home3 from "./assets/images/home3.avif";
import home4 from "./assets/images/home4.avif";
import home5 from "./assets/images/home5.avif";
import home6 from "./assets/images/home6.avif";
import FormModal from "./Form"; // ✅ import your Form.js modal

// 🔹 ButtonCard Component
function ButtonCard({ img, title, price, discount }) {
  const originalPrice = price ? Math.round(price / (1 - discount / 100)) : null;
  return (
    <button
      className="d-flex flex-column align-items-center justify-content-center text-center shadow-sm"
      style={{
        backgroundColor: "#f8f9fa",
        border: "none",
        borderRadius: "12px",
        width: "180px",
        height: "200px",
        padding: "10px",
        cursor: "pointer",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";
      }}
    >
      {img && (
        <img
          src={img}
          alt={title}
          style={{
            width: "60px",
            height: "60px",
            objectFit: "contain",
            marginBottom: "8px",
          }}
        />
      )}
      <h6 className="fw-semibold mb-1">{title}</h6>
      {price && discount && (
        <>
          <p className="mb-1 text-success fw-semibold">
            ₹{price}{" "}
            <span className="text-muted text-decoration-line-through ms-1">
              ₹{originalPrice}
            </span>
          </p>
          <p className="text-danger small mb-2">{discount}% OFF</p>
        </>
      )}
    </button>
  );
}

// 🔹 LabCard Component
function LabCard({ lab, onView }) {
  const { name, reviews, distance, hours, rating } = lab;

  return (
    <div
      className="shadow-sm rounded p-3 mb-3"
      style={{
        width: "250px",
        minHeight: "280px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h6>{name}</h6>
        <p className="mb-1">
          <FaStar className="me-1" style={{ color: "#f8c146" }} />
          {rating} ({reviews} reviews)
        </p>
        <p className="mb-1">
          <FaMapMarkerAlt className="me-1" style={{ color: "#6c757d" }} />
          {distance} km away
        </p>
        <p className="mb-1">
          <FaClock className="me-1" style={{ color: "#6c757d" }} />
          {hours} hrs open
        </p>
      </div>
      <button className="btn btn-danger mt-2" onClick={() => onView(lab)}>
        View Lab
      </button>
    </div>
  );
}

// 🔹 Main Page
export default function LabPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedLab, setSelectedLab] = useState(null);

  const handleViewLab = (lab) => {
    setSelectedLab(lab);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const firstSection = [
    { img: home4, title: "Full Body Checkup" },
    { img: home5, title: "Women's Health" },
    { img: home6, title: "Men's Health" },
    { img: home4, title: "Senior Citizens" },
    { img: home5, title: "Kids Health" },
  ];

  const labs = [
    {
      name: "Apollo Lab",
      reviews: 120,
      distance: 2.5,
      hours: 24,
      rating: 4.5,
      cost: "₹250",
      phone: "9876543210",
      address: "Near City Mall, Lucknow",
      img: home1,
    },
    {
      name: "City Health Lab",
      reviews: 85,
      distance: 1.2,
      hours: 12,
      rating: 4.2,
      cost: "₹430",
      phone: "9123456780",
      address: "Gomti Nagar, Lucknow",
      img: home2,
    },
    {
      name: "MedLife Lab",
      reviews: 200,
      distance: 3.5,
      hours: 24,
      rating: 4.8,
      cost: "₹260",
      phone: "N/A",
      address: "Alambagh, Lucknow",
      img: home3,
    },
    {
      name: "Wellness Lab",
      reviews: 60,
      distance: 0.8,
      hours: 10,
      rating: 4.1,
      cost: "₹600",
      phone: "N/A",
      address: "Hazratganj, Lucknow",
      img: home4,
    },
  ];

  const singleSlider = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="container-fluid my-4 mt-5 px-3">
      {/* 🔹 First Section */}
      <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
        {firstSection.map((item, i) => (
          <ButtonCard key={i} img={item.img} title={item.title} />
        ))}
      </div>

      {/* 🔹 Health Concerns */}
      <h4 className="fw-bold mb-3 text-danger text-center">
        Test by Health Concerns
      </h4>
      <div className="d-flex flex-wrap gap-2 ms-5 mb-4">
        {[
          "Fever & Fly",
          "Diabetes Care",
          "Vitamin Level",
          "Heart Health",
          "Kidney Health",
          "Thyroid Care",
          "Pregnancy",
          "Immunity Test",
        ].map((btnTitle, idx) => (
          <button key={idx} type="button" className="btn btn-outline-danger">
            {btnTitle}
          </button>
        ))}
      </div>

      {/* 🔹 Slider */}
      <Slider {...singleSlider} className="mb-4">
        {[home1, home2, home3].map((img, i) => (
          <div key={i} className="text-center px-2">
            <img
              src={img}
              alt={`spotlight-${i}`}
              className="img-fluid w-100"
              style={{
                height: "300px",
                objectFit: "contain",
                borderRadius: "15px",
              }}
            />
          </div>
        ))}
      </Slider>

      {/* 🔹 Popular Labs */}
      <h4 className="fw-bold mb-3 text-danger text-center mt-4">
        Popular Labs
      </h4>
      <div className="d-flex flex-wrap gap-3 justify-content-center mb-4">
        {labs.map((lab, idx) => (
          <LabCard key={idx} lab={lab} onView={handleViewLab} />
        ))}
      </div>

      {/* ✅ Show FormModal when clicked */}
      <FormModal
        show={showModal}
        handleClose={handleClose}
        selectedLab={selectedLab}
      />
    </div>
  );
}
