import "../styles.css";
export default function Biografia() {
  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Biografía</h2>

      <div id="carouselExample" className="carousel slide">

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="../src/imagenes/infancia.jpg"
              className="bio-img d-block w-100 img-fluid rounded"
              alt="grado"
            />
            <div className="carousel-caption d-none d-md-block bio-text">
              <h5>Infancia</h5>
              <p>Una foto de mi infancia celebrando mi cumpleaños número 4, un momento lleno de alegría y recuerdos con mi familia.</p>
            </div>
          </div>

          <div className="carousel-item ">
            <img
              src="../src/imagenes/grado.jpg"
              className="bio-img d-block w-100 img-fluid rounded"
              alt="grado"
            />
            <div className="carousel-caption d-none d-md-block bio-text">
              <h5>Grado Bachillerato</h5>
              <p>Mi grado de bachillerato, un momento muy importante en mi vida que marcó el inicio de nuevos retos y metas.</p>
            </div>
          </div>

          <div className="carousel-item ">
            <img
              src="../src/imagenes/Futbol.jpg"
              className="bio-img d-block w-100 img-fluid rounded"
              alt="grado"
            />
            <div className="carousel-caption d-none d-md-block bio-text">
              <h5>Pasiones</h5>
              <p>Una de mis grandes pasiones es el fútbol, un deporte que me gusta practicar y que forma parte importante de mi vida.</p>
            </div>
          </div>

        
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

    </div>
  );
}