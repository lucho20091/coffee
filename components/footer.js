class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #3E2723;
          color: #D7CCC8;
          padding: 3rem 2rem;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'Playfair Display', serif;
        }
        .footer-logo i {
          color: #D97706;
        }
        .footer-links h3 {
          font-size: 1.2rem;
          margin-bottom: 1rem;
          color: white;
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: #D7CCC8;
          text-decoration: none;
          transition: color 0.3s;
        }
        .footer-links a:hover {
          color: #D97706;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-links a {
          color: #D7CCC8;
          transition: color 0.3s;
        }
        .social-links a:hover {
          color: #D97706;
        }
        .copyright {
          text-align: center;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(215, 204, 200, 0.2);
        }
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <footer>
        <div class="footer-container">
          <div class="footer-about">
            <div class="footer-logo">
              <i data-feather="coffee"></i>
              Brewed Bliss
            </div>
            <p>Artisanal coffee crafted with care since 2010.</p>
            <div class="social-links">
              <a href="#"><i data-feather="instagram"></i></a>
              <a href="#"><i data-feather="twitter"></i></a>
              <a href="#"><i data-feather="facebook"></i></a>
            </div>
          </div>
          <div class="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="menu.html">Menu</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-links">
            <h3>Contact</h3>
            <ul>
              <li>123 Coffee Street</li>
              <li>Portland, OR 97201</li>
              <li>(555) 123-4567</li>
              <li>hello@brewedbliss.com</li>
            </ul>
          </div>
          <div class="footer-links">
            <h3>Hours</h3>
            <ul>
              <li>Mon-Fri: 6am - 8pm</li>
              <li>Sat: 7am - 9pm</li>
              <li>Sun: 7am - 6pm</li>
            </ul>
          </div>
        </div>
        <div class="copyright">
          <p>&copy; ${new Date().getFullYear()} Brewed Bliss Café. All rights reserved.</p>
        </div>
      </footer>
    `;
  }
}
customElements.define("custom-footer", CustomFooter);
