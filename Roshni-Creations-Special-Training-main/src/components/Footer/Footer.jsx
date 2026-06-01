import "./Footer.css";
import { IoLogoInstagram } from "react-icons/io5";
import { CgFacebook } from "react-icons/cg";
import { FaPinterestP } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-head">
        <h2>Roshni Creations</h2>

        <p>
          Minimal handcrafted jewellery designed for timeless elegance and
          modern femininity.
        </p>
      </div>

      <div className="footer-grid">
        <div>
          <h4>Pages</h4>
          <a href="/">Home</a>
          <a href="/">Collections</a>
          <a href="/">New Arrivals</a>
          <a href="/">Contact</a>
        </div>

        <div>
          <h4>Support</h4>
          <a href="/">Shipping</a>
          <a href="/">Returns</a>
          <a href="/">FAQs</a>
          <a href="/">Privacy Policy</a>
        </div>

        <div>
          <h4>Newsletter</h4>

          <div className="footer-input">
            <input type="text" placeholder="Enter your email" />
            <button>Join</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Roshni Creations</span>

        <div className="socials">
          <a href="/"><IoLogoInstagram /></a>
          <a href="/"><CgFacebook /></a>
          <a href="/"><FaPinterestP /></a>
        </div>
      </div>
    </footer>
  );
}