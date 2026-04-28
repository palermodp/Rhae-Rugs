import "../css/Hero.css";
import fondo from "../../assets/foto2.jpeg";

const Hero = () => {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${fondo})` }}
    >
      <div className="hero-content">

        <h1 className="hero-title">
          <span>Rhae</span> Rugs
        </h1>

        <p className="hero-subtitle">
          Diseños únicos hechos a mano. Convertimos tu idea en una alfombra real.
        </p>

        <a
          href="https://wa.me/5493416387107?text=Hola!%20Quiero%20una%20alfombra%20personalizada"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-btn"
        >
          💬 Pedir la mía
        </a>

      </div>
    </section>
  );
};

export default Hero;