import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./Medicine.css";

export default function AllCategories() {
  const NextArrow = ({ onClick }) => (
  <div
    className="slick-arrow slick-next"
    style={{ display: "block", right: "8px", zIndex: 2 }}
    onClick={onClick}
  >
    {/* <i className="bi bi-chevron-right fs-3 text-dark"></i> */}
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="slick-arrow slick-prev"
    style={{ display: "block", left: "8px", zIndex: 2 }}
    onClick={onClick}
  >
    {/* <i className="bi bi-chevron-left fs-3 text-dark"></i> */}
  </div>
);

  const [hovered, setHovered] = useState(false);        // 👈 ye chahiye
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [modalMedicine, setModalMedicine] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const goToHome = () => (window.location.href = "/");

  // Quick Access Cards
  const quickItems = [
    { title: "Pharmacy near Me", icon: "bi-clipboard2-pulse", color: "bg-warning-subtle" },
    { title: "Get 20% off on medicines", icon: "bi-capsule", color: "bg-success-subtle" },
    { title: "Health Insurance", icon: "bi-person-heart", color: "bg-info-subtle" },
    { title: "Health lab test", icon: "bi-lightbulb", color: "bg-danger-subtle" },
    { title: "Ayurveda", icon: "bi-flower3", color: "bg-primary-subtle" },
  ];

  // Health Problems
  const healthProblems = [
  { title: "Heart Health", icon: "bi-heart-pulse" },
  { title: "Diabetes Care", icon: "bi-droplet" },
  { title: "Liver Health", icon: "bi-emoji-smile" },
  { title: "Bone & Joint", icon: "bi-bandaid" },
  { title: "Kidney Care", icon: "bi-droplet-half" },
  { title: "Immunity Boosters", icon: "bi-shield-check" },
  { title: "Skin & Hair", icon: "bi-brush" },
  { title: "Stress Relief", icon: "bi-moon-stars" },
  { title: "Eye Care", icon: "bi-eye" },
  { title: "Digestive Health", icon: "bi-bag-heart" },
  { title: "Respiratory Health", icon: "bi-lungs" },
  { title: "Mental Wellness", icon: "bi-emoji-smile-upside-down" },
  { title: "Weight Management", icon: "bi-person" },
  { title: "Sleep Support", icon: "bi-moon" },
  { title: "Allergy Relief", icon: "bi-thermometer-half" },
];


  // Related Medicines
  const relatedMedicines = {
    "Heart Health": [
      { name: "CardioMax Capsule", img: "https://placehold.co/150x150?text=CardioMax" },
      { name: "HeartCare Tablet", img: "https://placehold.co/150x150?text=HeartCare" },
    ],
    "Diabetes Care": [
      { name: "SugarControl", img: "https://placehold.co/150x150?text=SugarControl" },
      { name: "GlucoSafe", img: "https://placehold.co/150x150?text=GlucoSafe" },
    ],
    "Liver Health": [
      { name: "LiverTone", img: "https://placehold.co/150x150?text=LiverTone" },
      { name: "LivCare", img: "https://placehold.co/150x150?text=LivCare" },
    ],
    "Bone & Joint": [
      { name: "CalciStrong", img: "https://placehold.co/150x150?text=CalciStrong" },
      { name: "FlexiJoint", img: "https://placehold.co/150x150?text=FlexiJoint" },
    ],
    "Kidney Care": [
      { name: "NephroAid", img: "https://placehold.co/150x150?text=NephroAid" },
      { name: "KidneyGuard", img: "https://placehold.co/150x150?text=KidneyGuard" },
    ],
    "Immunity Boosters": [
      { name: "ImmunoPlus", img: "https://placehold.co/150x150?text=ImmunoPlus" },
      { name: "StrongDefence", img: "https://placehold.co/150x150?text=StrongDefence" },
    ],
    "Skin & Hair": [
      { name: "GlowSkin", img: "https://placehold.co/150x150?text=GlowSkin" },
      { name: "HairGrow", img: "https://placehold.co/150x150?text=HairGrow" },
    ],
    "Stress Relief": [
      { name: "CalmMind", img: "https://placehold.co/150x150?text=CalmMind" },
      { name: "RelaxTab", img: "https://placehold.co/150x150?text=RelaxTab" },
    ],
    "Eye Care": [
      { name: "VisionPro", img: "https://placehold.co/150x150?text=VisionPro" },
      { name: "EyeSafe", img: "https://placehold.co/150x150?text=EyeSafe" },
    ],
  };

  const sliderSettings = {
    dots: false,
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    centerMode: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="container-fluid py-4" style={{ minHeight: "100vh", background: "#ffffff" }}>
      {/* Breadcrumb */}
      <div className="breadcrumb mb-4 ms-4">
        <span className="text-primary" style={{ cursor: "pointer" }} onClick={goToHome}>
          Home
        </span>
        <i className="bi bi-chevron-right text-secondary mx-2"></i>
        <span className="text-dark">Medicine</span>
      </div>

      {/* Quick Access Cards */}
      <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
        {quickItems.map((item, index) => (
          <div key={index}>
            <div
              className={`card text-center shadow-sm border-0 ${item.color} rounded-4`}
              style={{ height: "110px", width: "200px" }}
            >
              <div className="card-body d-flex justify-content-center align-items-center">
                <i className={`${item.icon} fs-3 me-2`} style={{ color: "maroon" }}></i>
                <h6 className="fw-bold mb-0 text-dark">{item.title}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Health Problems */}
      <h5 className="fw-bold mb-3 text-danger ms-4">Browse by Health Condition</h5>
      <div className="card shadow-sm border-0 rounded-4 p-4 mb-4">
        <div className="row g-3 justify-content-center">
          {healthProblems.map((item, index) => (
            <div
              key={index}
              className="col-xl-2 col-lg-3 col-md-4 col-sm-6 d-flex justify-content-center"
              onClick={() => setSelectedProblem(item.title)}
            >
              <div
                className="card shadow-sm border-1 rounded-4"
                style={{
                  cursor: "pointer",
                  transition: "0.2s",
                  width: "160px",
                  height: "60px",
                  border: selectedProblem === item.title ? "2px solid maroon" : "2px solid #ddd",
                }}
              >
                <div className="d-flex align-items-center justify-content-start h-100">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-start"
                    style={{
                      width: "50px",
                      height: "100%",
                      backgroundColor: "#f8d7da",
                      borderRight: "1px solid #ddd",
                    }}
                  >
                    <i className={`${item.icon} fs-4`} style={{ color: "maroon" }}></i>
                  </div>
                  <div className="flex-grow-1 bg-white d-flex align-items-center justify-content-center rounded-end px-2">
                    <span className="fw-bold text-dark text-center">{item.title}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


{/* Selected Problem Medicines */}
{selectedProblem && (
  <div
    className="card shadow-sm border-0 rounded-4 p-4 mb-4"
    onMouseLeave={() => setSelectedProblem(null)} // cursor bahar → hide section
  >
    <h5 className="fw-bold mb-3 text-danger">
      Medicines for {selectedProblem}
    </h5>

    <Slider {...sliderSettings} className="medicine-slider">
      {relatedMedicines[selectedProblem]?.map((med, i) => (
        <div key={i} className="slide-item">
          <div
            className="card text-center shadow-sm border-0"
            style={{
              borderRadius: "10px",
              width: "90%",
              margin: "auto",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={med.img}
              alt={med.name}
              className="card-img-top"
              style={{ height: "75px", objectFit: "contain" }}
            />
            <div className="p-2">
              <h6 className="fw-bold mb-2" style={{ fontSize: "0.85rem" }}>
                {med.name}
              </h6>
              <button className="btn btn-outline-danger btn-sm px-2 py-0">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  </div>
)}


{/* New Image Slider Section */}
  <h5 className="fw-bold mb-3 text-danger ms-4">Minimum 50 Percent Off</h5>
{/* Top Offers Section */}
<div className=" border-0 rounded-4 p-4 mb-4">
 

  <Slider
    dots={false}
    infinite={true}
    slidesToShow={4} // ek screen me 4 images
    slidesToScroll={1}
    arrows={true}
    nextArrow={<NextArrow />}   // Custom right arrow
    prevArrow={<PrevArrow />}   // Custom left arrow
    responsive={[
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ]}
  >
    {/* Slider Images */}
    {[
      "https://placehold.co/200x150?text=Img1",
      "https://placehold.co/200x150?text=Img2",
      "https://placehold.co/200x150?text=Img3",
      "https://placehold.co/200x150?text=Img4",
      "https://placehold.co/200x150?text=Img5",
      "https://placehold.co/200x150?text=Img6",
      "https://placehold.co/200x150?text=Img7",
      "https://placehold.co/200x150?text=Img8",
    ].map((img, index) => (
      <div key={index} className="px-2">
        <div className=" shadow-sm border-0 rounded-3 position-relative">
          {/* 50% OFF Badge */}
          <span
            className="position-absolute top-0 start-0 bg-danger text-white px-2 py-1 fw-bold"
            style={{ borderTopLeftRadius: "8px", borderBottomRightRadius: "8px", fontSize: "0.75rem" }}
          >
            50% OFF
          </span>
          <img
            src={img}
            alt={`Slider ${index}`}
            className="card-img-top"
            style={{ height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
        </div>
      </div>
    ))}
  </Slider>
</div>

{/* Popular Brands Section */}
 <h5 className="fw-bold mb-3 text-danger ms-4">Popular Brands</h5>
<div className="border-0 rounded-4 p-4 mb-4">
 

  <Slider
    dots={false}
    infinite={true}
    slidesToShow={5} // ek screen me 5 brand logos
    slidesToScroll={1}
    nextArrow={<NextArrow />}
    prevArrow={<PrevArrow />}
    responsive={[
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ]}
  >
    {/* Brand Logos */}
    {[
      "https://placehold.co/150x100?text=Brand1",
      "https://placehold.co/150x100?text=Brand2",
      "https://placehold.co/150x100?text=Brand3",
      "https://placehold.co/150x100?text=Brand4",
      "https://placehold.co/150x100?text=Brand5",
      "https://placehold.co/150x100?text=Brand6",
      "https://placehold.co/150x100?text=Brand7",
      "https://placehold.co/150x100?text=Brand8",
    ].map((logo, index) => (
      <div key={index} className="px-2">
        <div className=" border-0 rounded-3 d-flex align-items-center justify-content-center p-2">
          <img
            src={logo}
            alt={`Brand ${index + 1}`}
            style={{ height: "80px", objectFit: "contain" }}
          />
        </div>
      </div>
    ))}
  </Slider>
</div>


    </div>
  );
}
