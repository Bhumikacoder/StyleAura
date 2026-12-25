
import React, { useEffect, useState } from "react";
import {
  FaInstagram,
  FaPinterest,
  FaFacebookF,
  FaYoutube
} from "react-icons/fa";

const Footer = () => {
  const [footer, setFooter] = useState(null);

  useEffect(() => {
    fetch("https://styleaura-backend-flqa.onrender.com/api/footer")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setFooter(data.footer);
      })
      .catch((error) => console.log(error));
  }, []);

  if (!footer) return null;

  return (
    <footer className="styleaura-footer-section">
      <div className="styleaura-footer container-fluid">
        <div className="row">

          <div className="col-lg-3 col-md-6 footer-tagline">
            <h2>{footer.tagline}</h2>

            <button className="footer-country">
              🇮🇳 &nbsp; {footer.country} <span>⌄</span>
            </button>
          </div>

          <div className="col-lg-9">
            <div className="footer-tagline">
              <h2>{footer.tagline}</h2>
            </div>

            <div className="row pt-5">

              <div className="col-6 col-md-3 footer-column">
                <h5>Explore</h5>
                {footer.exploreLinks.map((link, index) => (
                  <a href={link.url} key={link._id || index}>
                    {link.title}
                  </a>
                ))}
              </div>

              <div className="col-6 col-md-3 footer-column">
                <h5>Information</h5>
                {footer.informationLinks.map((link, index) => (
                  <a href={link.url} key={link._id || index}>
                    {link.title}
                  </a>
                ))}
              </div>

              <div className="col-6 col-md-3 footer-column">
                <h5>Address</h5>
                <p>
                  {footer.address.name}
                  <br />
                  {footer.address.city}
                  <br />
                  {footer.address.state}
                  <br />
                  {footer.address.country}
                </p>
              </div>

              <div className="col-6 col-md-3 footer-column">
                <h5>Contact</h5>

                <a href={`mailto:${footer.email}`}>
                  {footer.email}
                </a>

                <a href={`tel:${footer.phone}`}>
                  {footer.phone}
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="styleaura-footer-bottom container-fluid">
        <p className="mb-0">{footer.copyright}</p>

        <div className="footer-social-icons">
          <a href={footer.socialLinks.instagram} target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>

          <a href={footer.socialLinks.pinterest} target="_blank" rel="noreferrer">
            <FaPinterest />
          </a>

          <a href={footer.socialLinks.facebook} target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>

          <a href={footer.socialLinks.youtube} target="_blank" rel="noreferrer">
            <FaYoutube />
          </a>
        </div>

      <a href="/admin/login" className="footer-admin-link">
        Admin Login
      </a>
      
      </div>
    </footer>
  );
};

export default Footer;
