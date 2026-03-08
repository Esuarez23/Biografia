export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">

      <div className="container py-4">

        <div className="row">

          <div className="col-md-6">
            <h5>Esteban Suarez Medina</h5>
            <p>
              desarrollada con React, TypeScript y Bootstrap.
            </p>
          </div>
          
          <div className="col-md-6 text-md-end">
            <h5>Contacto</h5>
            <p>Email: esuarez23@cuc.edu.co</p>
            <p>Barranquilla, Atlantico</p>
          </div>

        </div>

      </div>
      
      <div className="bg-secondary text-center py-2">
        © 2026 Esteban Suarez Medina
      </div>

    </footer>
  );
}