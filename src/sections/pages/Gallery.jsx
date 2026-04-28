import "../css/Gallery.css";

// 📸 Importar imágenes
import foto1 from "../../assets/foto1.png";
import foto2 from "../../assets/foto6.jpeg";
import foto3 from "../../assets/foto3.jpeg";
import foto5 from "../../assets/foto5.jpeg";

const Gallery = () => {
  return (
    <section className="gallery">
      <h2>Trabajos recientes</h2>

      <div className="gallery-grid">

        <div className="item">
          <img src={foto1} alt="Alfombra personalizada 1" />
        </div>

        <div className="item">
          <img src={foto2} alt="Alfombra personalizada 2" />
        </div>

        <div className="item">
          <img src={foto3} alt="Alfombra personalizada 3" />
        </div>

        <div className="item">
          <img src={foto5} alt="Alfombra personalizada 4" />
        </div>

      </div>
    </section>
  );
};

export default Gallery;