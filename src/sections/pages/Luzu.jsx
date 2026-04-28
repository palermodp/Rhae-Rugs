import "../css/Luzu.css";
import video from "../../assets/video1.mp4";

const Luzu = () => {
  return (
    <section className="luzu">
      <div className="luzu-container">

        {/* 🎥 Video */}
        <div className="luzu-video">
          <video
            src={video}
            controls
            autoPlay
            muted
            loop
          />
        </div>

        {/* 📝 Texto */}
        <div className="luzu-text">
          <h2>
            Nos viste en <span>LUZU</span>
          </h2>

          <p>
            Nuestro trabajo llegó a miles de personas en vivo cuando llevamos
            una de nuestras alfombras al programa de LUZU.
          </p>

          <p className="highlight">
            Un momento que marcó un antes y un después en Rhae Rugs.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Luzu;