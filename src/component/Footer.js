import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css"; // background aur style ke liye CSS file

export default function Footer() {
  return (
    <footer className="custom-footer text-dark pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          {/* Brand / About */}
          <div className="col-md-3 mb-4">
            <h3 className="text-primary">Medarpha</h3>
            <p>
              We bring medicines, lab tests, wellness, and healthcare services to your doorstep. 
              Trusted by thousands for affordable and reliable healthcare.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="footer-link">About Us</a></li>
              <li><a href="/services" className="footer-link">Services</a></li>
              <li><a href="/faq" className="footer-link">FAQ</a></li>
              <li><a href="/privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="/terms" className="footer-link">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Our Services</h5>
            <ul className="list-unstyled">
              <li><a href="/medicine" className="footer-link">Medicine Delivery</a></li>
              <li><a href="/lab" className="footer-link">Lab Tests</a></li>
              <li><a href="/care-plan" className="footer-link">Care Plans</a></li>
              <li><a href="/beauty" className="footer-link">Beauty & Wellness</a></li>
              <li><a href="/consultation" className="footer-link">Doctor Consultation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3 mb-4">
            <h5 className="mb-3">Contact Us</h5>
            <p><FaMapMarkerAlt className="me-2" /> 123 Health Street, New Delhi, India</p>
            <p><FaPhone className="me-2" /> +91 98765 43210</p>
            <p><FaEnvelope className="me-2" /> support@medicare.com</p>

            {/* Social Media */}
            <div className="d-flex gap-3 mt-3">
              <a href="https://facebook.com" className="footer-icon"><FaFacebook /></a>
              <a href="https://twitter.com" className="footer-icon"><FaTwitter /></a>
              <a href="https://instagram.com" className="footer-icon"><FaInstagram /></a>
              <a href="https://linkedin.com" className="footer-icon"><FaLinkedin /></a>
            </div>
          </div>
        </div>

        <hr />
        <div className="text-center">
          <p className="mb-0">&copy; {new Date().getFullYear()} MediCare+. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
