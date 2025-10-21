class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background-color: rgba(62, 39, 35, 0.95);
          backdrop-filter: blur(8px);
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          width: 100%;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .logo { 
          color: white; 
          font-weight: bold; 
          font-size: 1.5rem;
          font-family: 'Playfair Display', serif;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo i {
          color: #D97706;
        }
        ul { 
          display: flex; 
          gap: 2rem; 
          list-style: none; 
          margin: 0; 
          padding: 0; 
        }
        a { 
          color: white; 
          text-decoration: none; 
          transition: color 0.3s;
          font-weight: 500;
          position: relative;
        }
        a:hover { 
          color: #D97706;
        }
        a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #D97706;
          transition: width 0.3s;
        }
        a:hover::after {
          width: 100%;
        }
        .nav-actions {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }
        .nav-icon {
          color: white;
          transition: color 0.3s;
        }
        .nav-icon:hover {
          color: #D97706;
        }
        @media (max-width: 768px) {
          ul {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      <nav>
        <a href="index.html" class="logo">
          <i data-feather="coffee"></i>
          Brewed Bliss
        </a>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="menu.html">Menu</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
        <div class="nav-actions">
          <a href="#" class="nav-icon"><i data-feather="search"></i></a>
          <a href="#" class="nav-icon"><i data-feather="shopping-cart"></i></a>
        </div>
      </nav>
    `;
  }
}
customElements.define("custom-navbar", CustomNavbar);
