import "../css/About.css";
import nosotros from "../../assets/nosotros.jpeg";

const About = () => {
  return (
    <section className="about">
      <div className="about-container">

        {/* 📸 Imagen */}
        <div className="about-image">
          <img src={nosotros} alt="Milena y Martín - Rhae Rugs" />
        </div>

        {/* 📝 Texto */}
        <div className="about-text">

          <h2>
            Detrás de <span>Rhae Rugs</span>
          </h2>

          <p className="intro">
            Somos <strong>Milena y Martín</strong>, creadores de Rhae Rugs.
          </p>

          <p>
            Hace más de 3 años comenzamos este camino con una idea simple:
            transformar diseños en piezas únicas hechas a mano.
          </p>

          <p>
            Lo que empezó como un proyecto con mucha pasión, hoy es nuestro
            trabajo de todos los días.
          </p>

          <p className="highlight-text">
            Creamos alfombras únicas, hechas especialmente para cada persona.
          </p>

        </div>

      </div>
    </section>
  );
};

export default About;