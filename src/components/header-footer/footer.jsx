"use client";
import React, { useState } from "react";
import {
  FaCar,
  FaPaperPlane,
  FaGlobe,
  FaPlane,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
  FaArrowRight,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCcMastercard,
  FaCcVisa,
  FaCcPaypal,
  FaApplePay,
  FaChevronUp,
} from "react-icons/fa";

export const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
    setEmail("");
  };

  const quickLinks = [
    "Home",
    "About us",
    "Our Service",
    "Terms of Service",
    "Tour Booking Now",
  ];

  const instagramPosts = [
    { id: 1, title: "Eiffel Tower", type: "landmark" },
    { id: 2, title: "Beach Scene", type: "beach" },
    { id: 3, title: "Boat View", type: "water" },
    { id: 4, title: "Family Beach", type: "family" },
    { id: 5, title: "City View", type: "city" },
    { id: 6, title: "Modern Building", type: "architecture" },
  ];

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <div className="car-icon">
            <FaCar />
          </div>
          <h2 className="newsletter-title">
            Get Updated The Latest Newsletter
          </h2>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="subscribe-btn">
              <span>Subscribe Now</span>
              <div className="paper-plane-icon">
                <FaPaperPlane />
              </div>
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="main-footer">
        <div className="footer-container">
          {/* Company Info */}
          <div className="footer-column company-info">
            <div className="logo-section">
              <div className="logo">
                <div className="globe-icon">
                  <FaGlobe />
                </div>
                <div className="airplane-icon">
                  <FaPlane />
                </div>
              </div>
              <div className="logo-text">
                <h3>Tourm</h3>
                <p>Explore World</p>
              </div>
            </div>
            <p className="company-description">
              Rapidiously myocardinate cross-platform intellectual capital
              model. Appropriately create interactive infrastructures
            </p>
            <div className="social-icons">
              <div className="social-icon facebook">
                <FaFacebookF />
              </div>
              <div className="social-icon twitter">
                <FaTwitter />
              </div>
              <div className="social-icon linkedin">
                <FaLinkedinIn />
              </div>
              <div className="social-icon whatsapp">
                <FaWhatsapp />
              </div>
              <div className="social-icon instagram">
                <FaInstagram />
              </div>
            </div>
            <div className="blue-dot"></div>
          </div>

          {/* Quick Links */}
          <div className="footer-column quick-links">
            <h3 className="column-title">Quick Links</h3>
            <ul className="links-list">
              {quickLinks.map((link, index) => (
                <li key={index} className="link-item">
                  <span className="arrow-icon">
                    <FaArrowRight />
                  </span>
                  <a href="#" className="link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="footer-column get-in-touch">
            <h3 className="column-title">Get In Touch</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">
                  <FaPhone />
                </span>
                <span className="contact-text">+01 234 567 890</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">
                  <FaPhone />
                </span>
                <span className="contact-text">+09 876 543 210</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">
                  <FaEnvelope />
                </span>
                <span className="contact-text">mailinfo00@tourm.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">
                  <FaEnvelope />
                </span>
                <span className="contact-text">support24@tourm.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">
                  <FaMapMarkerAlt />
                </span>
                <span className="contact-text">
                  789 Inner Lane, Holy park, California, USA
                </span>
              </div>
            </div>
          </div>

          {/* Instagram Posts */}
          <div className="footer-column instagram-posts">
            <h3 className="column-title">Instagram Post</h3>
            <div className="instagram-grid">
              {instagramPosts.map((post) => (
                <div key={post.id} className={`instagram-item ${post.type}`}>
                  <div className="post-image">
                    {post.type === "landmark" && (
                      <>
                        <div className="eiffel-tower">
                          <div className="tower-base"></div>
                          <div className="tower-top"></div>
                        </div>
                        <div className="tower-sky"></div>
                      </>
                    )}
                    {post.type === "beach" && (
                      <>
                        <div className="beach-chairs">
                          <div className="beach-chair"></div>
                          <div className="beach-chair"></div>
                        </div>
                        <div className="beach-sand"></div>
                        <div className="beach-ocean"></div>
                      </>
                    )}
                    {post.type === "water" && (
                      <>
                        <div className="boat-water">
                          <div className="boat"></div>
                          <div className="water-ripples"></div>
                        </div>
                        <div className="water-bg"></div>
                      </>
                    )}
                    {post.type === "family" && (
                      <>
                        <div className="family-group">
                          <div className="family-person"></div>
                          <div className="family-person"></div>
                          <div className="family-person"></div>
                        </div>
                        <div className="family-beach"></div>
                      </>
                    )}
                    {post.type === "city" && (
                      <>
                        <div className="city-buildings">
                          <div className="building building-1"></div>
                          <div className="building building-2"></div>
                          <div className="building building-3"></div>
                        </div>
                        <div className="city-sky"></div>
                      </>
                    )}
                    {post.type === "architecture" && (
                      <>
                        <div className="modern-building">
                          <div className="building-structure"></div>
                          <div className="building-windows"></div>
                        </div>
                        <div className="building-water"></div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bottom-bar">
        <div className="bottom-content">
          <div className="copyright">
            <span>Copyright 2025 Tourm. All Rights Reserved.</span>
          </div>
          <div className="payment-methods">
            <span className="payment-text">We Accept</span>
            <div className="payment-logos">
              <div className="payment-logo mastercard">
                <FaCcMastercard />
              </div>
              <div className="payment-logo visa">
                <FaCcVisa />
              </div>
              <div className="payment-logo paypal">
                <FaCcPaypal />
              </div>
              <div className="payment-logo apple-pay">
                <FaApplePay />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button className="scroll-to-top">
        <FaChevronUp />
      </button>

      <style jsx>{`
        .footer {
          background: #2c5f5f;
          color: white;
          font-family: "Arial", sans-serif;
        }

        /* Newsletter Section */
        .newsletter-section {
          padding: 40px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .newsletter-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 40px;
          position: relative;
        }

        .car-icon {
          position: absolute;
          top: -20px;
          left: 0;
          font-size: 24px;
          opacity: 0.7;
        }

        .newsletter-title {
          font-size: 32px;
          font-weight: bold;
          margin: 0;
          flex: 1;
        }

        .newsletter-form {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .newsletter-form input {
          padding: 15px 20px;
          border: 2px solid white;
          border-radius: 8px;
          background: transparent;
          color: white;
          font-size: 16px;
          min-width: 250px;
        }

        .newsletter-form input::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        .newsletter-form input:focus {
          outline: none;
          border-color: #87ceeb;
        }

        .subscribe-btn {
          background: #87ceeb;
          border: none;
          color: white;
          padding: 15px 25px;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .subscribe-btn:hover {
          background: #4682b4;
          transform: translateY(-2px);
        }

        .paper-plane-icon {
          font-size: 18px;
        }

        /* Main Footer */
        .main-footer {
          padding: 60px 20px;
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr 1.5fr;
          gap: 40px;
        }

        .footer-column {
          position: relative;
        }

        /* Company Info */
        .company-info {
          position: relative;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .logo {
          position: relative;
          width: 50px;
          height: 50px;
          background: #87ceeb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .globe-icon {
          font-size: 24px;
        }

        .airplane-icon {
          position: absolute;
          top: -5px;
          right: -5px;
          font-size: 16px;
          background: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #2c5f5f;
        }

        .logo-text h3 {
          font-size: 24px;
          font-weight: bold;
          margin: 0;
        }

        .logo-text p {
          font-size: 14px;
          margin: 0;
          opacity: 0.8;
        }

        .company-description {
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 25px;
          opacity: 0.9;
        }

        .social-icons {
          display: flex;
          gap: 10px;
        }

        .social-icon {
          width: 35px;
          height: 35px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 16px;
        }

        .social-icon:hover {
          background: #87ceeb;
          transform: translateY(-2px);
        }

        .blue-dot {
          position: absolute;
          top: 0;
          left: -20px;
          width: 8px;
          height: 8px;
          background: #87ceeb;
          border-radius: 50%;
        }

        /* Column Titles */
        .column-title {
          font-size: 18px;
          font-weight: bold;
          margin: 0 0 25px 0;
        }

        /* Quick Links */
        .links-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .link-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .arrow-icon {
          color: #87ceeb;
          font-size: 14px;
        }

        .link {
          color: white;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s ease;
        }

        .link:hover {
          color: #87ceeb;
        }

        /* Get In Touch */
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .contact-icon {
          font-size: 16px;
          color: #87ceeb;
        }

        .contact-text {
          font-size: 14px;
          opacity: 0.9;
        }

        /* Instagram Posts */
        .instagram-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .instagram-item {
          aspect-ratio: 1;
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .instagram-item:hover {
          transform: scale(1.05);
        }

        .post-image {
          width: 100%;
          height: 100%;
          position: relative;
        }

        /* Instagram Post Styles */
        .landmark {
          background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
        }

        .eiffel-tower {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
        }

        .tower-base {
          width: 8px;
          height: 30px;
          background: #333;
          margin: 0 auto;
        }

        .tower-top {
          width: 0;
          height: 0;
          border-left: 15px solid transparent;
          border-right: 15px solid transparent;
          border-bottom: 20px solid #333;
          margin: 0 auto;
        }

        .tower-sky {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(180deg, #87ceeb 0%, #ffffff 100%);
        }

        .beach {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
        }

        .beach-chairs {
          position: absolute;
          bottom: 30%;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
        }

        .beach-chair {
          width: 10px;
          height: 12px;
          background: #8b4513;
          border-radius: 2px;
        }

        .beach-sand {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 40%;
          background: #f4a460;
        }

        .beach-ocean {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 20%;
          background: #87ceeb;
        }

        .water {
          background: linear-gradient(135deg, #87ceeb 0%, #4682b4 100%);
        }

        .boat-water {
          position: absolute;
          bottom: 30%;
          left: 50%;
          transform: translateX(-50%);
        }

        .boat {
          width: 15px;
          height: 8px;
          background: #fff;
          border-radius: 0 0 50% 50%;
        }

        .water-ripples {
          position: absolute;
          bottom: -5px;
          left: 0;
          right: 0;
          height: 3px;
          background: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.3) 0px,
            rgba(255, 255, 255, 0.3) 5px,
            transparent 5px,
            transparent 10px
          );
        }

        .water-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, #87ceeb 0%, #4682b4 100%);
        }

        .family {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
        }

        .family-group {
          position: absolute;
          bottom: 25%;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 5px;
        }

        .family-person {
          width: 8px;
          height: 12px;
          background: #333;
          border-radius: 50% 50% 0 0;
        }

        .family-beach {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 30%;
          background: #f4a460;
        }

        .city {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
        }

        .city-buildings {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 3px;
          align-items: end;
        }

        .building {
          background: #333;
          border-radius: 2px 2px 0 0;
        }

        .building-1 {
          width: 8px;
          height: 20px;
        }

        .building-2 {
          width: 10px;
          height: 25px;
        }

        .building-3 {
          width: 6px;
          height: 15px;
        }

        .city-sky {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(180deg, #87ceeb 0%, #ffffff 100%);
        }

        .architecture {
          background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
        }

        .modern-building {
          position: absolute;
          bottom: 20%;
          left: 50%;
          transform: translateX(-50%);
        }

        .building-structure {
          width: 20px;
          height: 30px;
          background: #333;
          border-radius: 3px;
        }

        .building-windows {
          position: absolute;
          top: 5px;
          left: 2px;
          right: 2px;
          height: 20px;
          background: repeating-linear-gradient(
            0deg,
            #87ceeb 0px,
            #87ceeb 3px,
            transparent 3px,
            transparent 6px
          );
        }

        .building-water {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 25%;
          background: #87ceeb;
        }

        /* Bottom Bar */
        .bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding: 20px;
        }

        .bottom-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .copyright {
          font-size: 14px;
          opacity: 0.8;
        }

        .payment-methods {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .payment-text {
          font-size: 14px;
          opacity: 0.8;
        }

        .payment-logos {
          display: flex;
          gap: 10px;
        }

        .payment-logo {
          width: 30px;
          height: 20px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .payment-logo:hover {
          background: #87ceeb;
          transform: translateY(-2px);
        }

        /* Scroll to Top Button */
        .scroll-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 50px;
          height: 50px;
          background: #87ceeb;
          border: none;
          border-radius: 50%;
          color: white;
          font-size: 20px;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .scroll-to-top:hover {
          background: #4682b4;
          transform: translateY(-3px);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .newsletter-content {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }

          .newsletter-title {
            font-size: 24px;
          }

          .newsletter-form {
            flex-direction: column;
            width: 100%;
          }

          .newsletter-form input {
            min-width: auto;
            width: 100%;
          }

          .footer-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .bottom-content {
            flex-direction: column;
            gap: 15px;
            text-align: center;
          }

          .instagram-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .newsletter-title {
            font-size: 20px;
          }

          .instagram-grid {
            grid-template-columns: 1fr;
          }

          .social-icons {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};
