import "../styles.css";
export default function Galeria() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Galería</h2>

      <div className="row">

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/campeon.jpg"
            className="img-fluid rounded galeria-img"
            alt="imagen1"
          />
        </div>

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/valledupar.jpg"
            className="img-fluid rounded galeria-img"
            alt="infancia"
          />
        </div>

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/fuchibol.jpg"
            className="img-fluid rounded galeria-img"
            alt="imagen3"
          />
        </div>

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/Torneo.jpg"
            className="img-fluid rounded galeria-img"
            alt="imagen1"
          />
        </div>

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/Viaje.jpg"
            className="img-fluid rounded galeria-img"
            alt="infancia"
          />
        </div>

        <div className="col-md-4 mb-5">
          <img
            src="../src/imagenes/Medellin.jpg"
            className="img-fluid rounded galeria-img"
            alt="imagen3"
          />
        </div>

      </div>
    </div>
  );
}