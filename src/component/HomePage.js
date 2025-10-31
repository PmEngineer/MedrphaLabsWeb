import React, { useState } from "react";
import Slider from "react-slick";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./HomePage.css";

// ✅ Import images
import home1 from "./assets/images/home1.avif";
import home2 from "./assets/images/home2.avif";
import home3 from "./assets/images/home3.avif";
import home4 from "./assets/images/home4.avif";
import home5 from "./assets/images/home5.avif";
import home6 from "./assets/images/home6.avif";
import home7 from "./assets/images/home7.avif";
import home8 from "./assets/images/home8.avif";
import pic1 from "./assets/images/pic1.avif";
import pic2 from "./assets/images/pic2.avif";
import pic3 from "./assets/images/pic3.avif";
import pic4 from "./assets/images/pic4.avif";
import pic5 from "./assets/images/pic5.avif";
import pic6 from "./assets/images/pic6.avif";
import product from "./assets/images/product.webp";
import product1 from "./assets/images/product1.webp";
import medicinnew from "./assets/images/medicinnew.jpg";
import medicinenew1 from "./assets/images/medicinenew1.webp";
import brand from "./assets/images/brand.webp";
import brand1 from "./assets/images/brand1.webp";
import brand2 from "./assets/images/brand2.avif"; // ✅ unique name


// 🔹 Offer Card
function OfferCard({ img, title, bgColor }) {
  return (
    <div
      className="offer-card text-center rounded shadow-sm p-2"
      style={{
        backgroundColor: bgColor,
        width: "100%",
        maxWidth: "200px",
        height: "160px",
        margin: "0 auto",
      }}
    >
      <p className="text-danger fw-bold mb-1">UPTO 60% OFF</p>
      <img
        src={img}
        alt={title}
        className="img-fluid mb-1 rounded"
        style={{ width: "60px", height: "60px", objectFit: "contain" }}
      />
      <h6 className="fw-semibold mt-1">{title}</h6>
    </div>
  );
}

// 🔹 Product Card
function ProductCard({ product, qty, onAdd, onIncrement, onDecrement }) {
  const originalPrice = Math.round(product.price / (1 - product.discount / 100));

  return (
    <div className="p-3 border rounded text-center bg-white shadow-sm h-100">
      <img
        src={product.img}
        alt={product.title}
        className="img-fluid mb-2 rounded"
        style={{ height: 130, objectFit: "cover", width: "60%" }}
      />
      <h6>{product.title}</h6>
      <p className="mb-1 text-success fw-semibold">
        ₹{product.price}{" "}
        <span className="text-muted text-decoration-line-through ms-1">
          ₹{originalPrice}
        </span>
      </p>
      <p className="text-danger small mb-2">{product.discount}% OFF</p>

      {qty === 0 ? (
        <button className="btn btn-primary btn-sm w-100" onClick={onAdd}>
          Add to Cart
        </button>
      ) : (
        <div className="d-flex justify-content-center align-items-center gap-2">
          <button className="btn btn-outline-primary btn-sm" onClick={onDecrement}>
            <i className="bi bi-dash"></i>
          </button>
          <span className="fw-semibold">{qty}</span>
          <button className="btn btn-outline-primary btn-sm" onClick={onIncrement}>
            <i className="bi bi-plus"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default function AllCategories() {
  const [cartQty, setCartQty] = useState(Array(6).fill(0));
  // brand section
 const brands = [
  { img: brand, name: "Nike" },
  { img: brand1, name: "Adidas" },
  { img: brand2, name: "Puma" },
  { img: brand, name: "Nike" },
  { img: brand1, name: "Adidas" },
  { img: brand2, name: "Puma" },
  { img: brand, name: "Nike" },
  { img: brand1, name: "Adidas" },
  { img: brand2, name: "Puma" },
  { img: brand, name: "Nike" },
 
];


  const products = [
    { img: pic1, title: "Herbal Face Wash", price: 299, discount: 20 },
    { img: pic2, title: "Vitamin C Serum", price: 499, discount: 15 },
    { img: pic3, title: "Organic Shampoo", price: 399, discount: 25 },
    { img: pic4, title: "Hair Conditioner", price: 350, discount: 10 },
    { img: pic5, title: "Protein Powder", price: 899, discount: 30 },
    { img: pic6, title: "Aloe Vera Gel", price: 250, discount: 18 },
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
const darkCards = [
  { img: product, title: "Truuth Crepe Bandage", price: 299, discount: 20 },
  { img: product1, title: "Truuth Crepe Bandage", price: 499, discount: 15 },
  { img: home4, title: "Truuth Crepe Bandage", price: 399, discount: 10 },
  { img: home5, title: "Truuth Crepe Bandage", price: 599, discount: 25 },
  { img: home6, title: "Truuth Crepe Bandage", price: 899, discount: 30 },
];


  const sliderSettings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,      // ek row me 3 cards
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  
  };

  return (
    <div className="container-fluid my-4 mt-5 px-3">
      {/* 🔹 Offer Section - CENTERED */}
      <div className="row mb-4 justify-content-center" style={{ rowGap: "10px", columnGap: "5px" }}>
        <div className="col-4 col-md-3 col-lg-2 p-1">
          <OfferCard img={home4} title="Test" bgColor="#ffe8e8" />
        </div>
        <div className="col-4 col-md-3 col-lg-2 p-1">
          <OfferCard img={home5} title="Report" bgColor="#dceffdff" />
        </div>
        <div className="col-4 col-md-3 col-lg-2 p-1">
          <OfferCard img={home6} title="Book Name" bgColor="#e8ffe8" />
        </div>
      </div>

      {/* 🔹 Spotlight Slider */}
      <h4 className="card-title fw-bold mb-3 text-danger text-center">Category Details</h4>
      <Slider {...singleSlider} className="mb-4">
        {[home1, home2, home3].map((img, i) => (
          <div key={i} className="text-center">
            <img
              src={img}
              alt={`spotlight-${i}`}
              className="img-fluid w-100"
              style={{ height: "300px", objectFit: "contain", borderRadius: "15px" }}
            />
          </div>
        ))}
      </Slider>

      {/* 🔹 Third Section - Prescription Options */}
      <h4 className="fw-bold text-danger text-center mb-3">Prescription Options</h4>
      <div className="d-flex justify-content-center gap-3 flex-wrap mb-4">
        {/* No Prescription Card */}
        <div className="p-3 border rounded shadow-sm text-center" style={{ width: "30%" }}>
          <h5 className="fw-bold text-dark">No prescription?</h5>
          <h5 className="fw-bold text-dark">No problem!</h5>
          <p className="mb-1">Place order & get free doctor</p>
          <p className="mb-3">Consultation call in 5 min!</p>
          <button className="btn btn-danger w-50">Order Now</button>
        </div>

        {/* Have Prescription Card */}
        <div className="p-3 border rounded shadow-sm text-center" style={{ width: "30%" }}>
          <h5 className="fw-bold text-dark">Have a </h5>
           <h5 className="fw-bold text-dark">prescription?</h5>
          <p className="mb-1">Simply upload and we</p>
          <p className="mb-3">Will help place order on your behalf</p>
          <button className="btn btn-danger w-50">Upload</button>
        </div>
      </div>

      {/* 🔹 Product section 4  */}
{/* 🔹 Specialized Banner Section */}
<h4 className="fw-bold text-danger text-center mb-3 mt-4">Specialized Banner</h4>
<Slider
  dots={false}
  arrows={true}
  infinite={true}
  speed={500}
  slidesToScroll={1}
  autoplay={true}
  autoplaySpeed={3000}
  variableWidth={true}
>
  {[home4, home5, home6, home7, home8].map((img, i) => (
    <div key={i} style={{ width: "auto" }}>
      <div
        style={{
          display: "inline-block",
          marginRight: "16px", // gap between cards
          border: "1px solid #ddd",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <img
          src={img}
          alt={`banner-${i}`}
          style={{
            display: "block",
            width: "auto",
            maxHeight: "250px",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  ))}
</Slider>

{/* 🔹 Shop by Category Section */}
<h4 className="fw-bold text-danger mb-3 text-center mt-4">Shop by Category</h4>

<div className="d-flex justify-content-start gap-3 flex-wrap ms-4">
  {/* First Image */}
  <img
    src={medicinnew}
    alt="Category 1"
    style={{
      width: "120px",       // width kam kiya
      height: "100px",      // height kam kiya
      objectFit: "cover",   // proportion maintain
      borderRadius: "8px",  // optional rounding
    }}
  />

  {/* Second Image */}
  <img
    src={medicinenew1}
    alt="Category 2"
    style={{
     width: "120px",       // width kam kiya
      height: "100px",      // height kam kiya
      objectFit: "cover",   // proportion maintain
      borderRadius: "8px",
    }}
  />
</div>

<div className="p-4 mt-4" style={{ backgroundColor: "#325440ff" }}>
  <h4 className="text-white fw-bold mb-4">Limited Time Deals</h4>

  <Slider
    {...sliderSettings}
    variableWidth={true}
    dots={false}
    arrows={true}
    infinite={true}
    speed={500}
    slidesToScroll={1}
  >
    {darkCards.map((card, i) => {
      const originalPrice = Math.round(card.price / (1 - card.discount / 100));
      return (
        <div key={i}>
          <div
            className="bg-light p-3 rounded text-center shadow-sm d-flex flex-column"
            style={{ height: "250px", width: "200px" }}
          >
            <img
              src={card.img}
              alt={card.title}
              className="img-fluid mb-2 rounded"
              style={{
                height: "100px",
                width: "100%",
                objectFit: "contain",
              }}
            />
            <h6 className="fw-semibold mt-auto mb-1">{card.title}</h6>
            <p className="mb-1 text-success fw-semibold">
              ₹{card.price}{" "}
              <span className="text-muted text-decoration-line-through ms-1">
                ₹{originalPrice}
              </span>
            </p>
            <p className="text-danger small mb-2">{card.discount}% OFF</p>
            <div className="d-flex justify-content-end mt-auto">
              <button className="btn btn-danger">Add+</button>
            </div>
          </div>
        </div>
      );
    })}
  </Slider>
</div>

<div className="container text-center mt-4 mb-5">
      {/* ✅ Section Title */}
      <h4 className="fw-bold text-danger mb-3 text-center mt-4">
        Featured Brand
      </h4>

      {/* ✅ Brand Circle List */}
      <div className="d-flex flex-wrap justify-content-center gap-4">
        {brands.map((brand, i) => (
          <div key={i} className="text-center">
            {/* ✅ Circular image container */}
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                overflow: "hidden",
                border: "2px solid #ddd",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fff",
                margin: "0 auto",
              }}
            >
              <img
                src={brand.img}
                alt={brand.name}
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "contain",
                }}
              />
            </div>

            {/* ✅ Brand name below image */}
            <p
              className="fw-semibold mt-2"
              style={{ fontSize: "14px", color: "#333" }}
            >
              {brand.name}
            </p>
          </div>
        ))}
      </div>
    </div>
<h4 className="fw-bold text-danger text-center mb-3 mt-4">Trending Today</h4>
<Slider
  dots={false}
  arrows={true}
  infinite={true}
  speed={500}
  slidesToScroll={1}
  autoplay={true}
  autoplaySpeed={3000}
  variableWidth={true}
>
  {[home4, home5, home6, home7, home8].map((img, i) => (
    <div key={i} style={{ width: "auto" }}>
      <div
        style={{
          display: "inline-block",
          marginRight: "16px", // gap between cards
          border: "1px solid #ddd",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <img
          src={img}
          alt={`banner-${i}`}
          style={{
            display: "block",
            width: "auto",
            maxHeight: "250px",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  ))}
</Slider>
  


    </div>
  );
}
