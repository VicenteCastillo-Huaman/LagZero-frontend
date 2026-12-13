export default function Footer({ setVista }) {
  return (
    <footer className="mt-5 pt-4 pb-3 border-top border-secondary" style={{ backgroundColor: '#070a0e' }}>
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-5 d-flex align-items-center gap-3">
            <img src="/imagenes/LagZero.jpeg" alt="LagZero" width="54" height="54" className="rounded-3" />
            <div>
              <h5 className="mb-1 fw-bold text-white">LAGZERO — Equipa tu juego</h5>
              <p className="mb-0 small text-secondary">
                Hardware, periféricos y consolas de alto rendimiento con despacho a todo Chile.
              </p>
            </div>
          </div>
          <div className="col-md-4 d-flex gap-3 justify-content-md-center">
            <button className="btn btn-link text-secondary text-decoration-none p-0" onClick={() => setVista('catalogo')}>Catálogo</button>
            <button className="btn btn-link text-secondary text-decoration-none p-0" onClick={() => setVista('ofertas')}>Ofertas</button>
            <button className="btn btn-link text-secondary text-decoration-none p-0" onClick={() => setVista('blog')}>Blog</button>
            <button className="btn btn-link text-secondary text-decoration-none p-0" onClick={() => setVista('contacto')}>Contacto</button>
          </div>
          <div className="col-md-3 text-md-end small text-secondary">
            © 2026 LagZero Store · Proyecto DSY1104 Duoc UC
          </div>
        </div>
      </div>
    </footer>
  );
}