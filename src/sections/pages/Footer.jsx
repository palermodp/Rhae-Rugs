import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h3>Rhae Rugs</h3>

        <p>Alfombras personalizadas hechas a mano</p>

        <div className="footer-links">

          {/* Instagram */}
          <a href="https://www.instagram.com/rhae.rugs/" target="_blank">
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 
              5-5V7c0-2.8-2.2-5-5-5H7zm5 5.8A4.2 4.2 0 1 1 7.8 12 
              4.2 4.2 0 0 1 12 7.8zm0 6.9A2.7 2.7 0 1 0 9.3 12 
              2.7 2.7 0 0 0 12 14.7zm4.5-7.4a1 1 0 1 1-1-1 
              1 1 0 0 1 1 1z"/>
            </svg>
          </a>

          {/* WhatsApp */}
          <a href="https://wa.me/5493416387107" target="_blank">
            <svg viewBox="0 0 24 24" className="icon">
              <path d="M20 4.9A9.9 9.9 0 0 0 12.1 2C6.6 2 2.1 
              6.5 2.1 12c0 1.7.4 3.3 1.2 4.8L2 22l5.3-1.4c1.4.7 
              2.9 1.1 4.5 1.1h.1c5.5 0 10-4.5 
              10-10 0-2.7-1-5.2-2.9-6.8zM12.1 
              20c-1.4 0-2.7-.4-3.9-1l-.3-.2-3.1.8.8-3-.2-.3c-.7-1.2-1-2.6-1-4 
              0-4.5 3.7-8.2 8.2-8.2 2.2 0 4.2.8 
              5.7 2.3 1.5 1.5 2.3 3.5 2.3 5.7 
              0 4.5-3.7 8.2-8.2 8.2zm4.5-6.1c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.8-.1.1-.3.1-.5 
              0-.2-.1-.9-.3-1.7-1-.6-.5-1-1.1-1.1-1.3-.1-.2 
              0-.3.1-.5.1-.1.2-.3.3-.4.1-.1.1-.2.2-.4.1-.1 
              0-.3 0-.4 0-.1-.5-1.3-.7-1.8-.2-.5-.4-.4-.5-.4h-.4c-.1 
              0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 
              1.6 2.5 4 3.4.6.2 1 .3 1.3.4.6.2 1.1.2 
              1.5.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.2-1 
              0-.1-.2-.2-.4-.3z"/>
            </svg>
          </a>

        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Rhae Rugs
        </p>

      </div>
    </footer>
  );
};

export default Footer;