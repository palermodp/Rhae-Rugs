import "./WhatsappButton.css";

const WhatsappButton = () => {
  return (
    <a
      href="https://wa.me/5493416387107"
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24">
        <path d="M20 4.9A9.9 9.9 0 0 0 12.1 2C6.6 2 2.1 
        6.5 2.1 12c0 1.7.4 3.3 1.2 4.8L2 22l5.3-1.4c1.4.7 
        2.9 1.1 4.5 1.1h.1c5.5 0 10-4.5 
        10-10 0-2.7-1-5.2-2.9-6.8z"/>
      </svg>
    </a>
  );
};

export default WhatsappButton;