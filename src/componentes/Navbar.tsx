import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Esteban Suarez Medina</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/biografia">Biografía</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/logros">Logros</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/galeria">Galería</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contacto">Contacto</Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}