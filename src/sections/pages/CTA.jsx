import "../css/CTA.css";

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">

        <h2>
          Tu idea puede ser la próxima alfombra
        </h2>

        <p>
          Escribinos y empezá a crear una pieza única hecha especialmente para vos.
        </p>

        <a
          href="https://wa.me/5493416387107?text=Hola!%20Quiero%20una%20alfombra%20personalizada"
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Quiero la mía
        </a>

      </div>
    </section>
  );
};

export default CTA;