export default function Contacto() {
  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Contacto</h2>

      <form>

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input type="email" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Mensaje</label>
          <textarea className="form-control"></textarea>
        </div>

        <button className="btn btn-primary">Enviar</button>

      </form>

    </div>
  );
}