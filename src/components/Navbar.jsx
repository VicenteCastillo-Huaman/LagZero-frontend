export default function Navbar({ vista, setVista, usuario, handleLogout, carritoCount }) {
  const links = [
    { id: 'home', label: 'Inicio' },
    { id: 'catalogo', label: 'Catálogo' },
    { id: 'categorias', label: 'Categorías' },
    { id: 'ofertas', label: 'Ofertas' },
    { id: 'blog', label: 'Blog Gamer' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'contacto', label: 'Contacto' }
  ];

  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark navbar-lz py-2">
        <div className="container">
          <button
            className="navbar-brand btn btn-link text-decoration-none d-flex align-items-center gap-2 p-0"
            onClick={() => setVista('home')}
          >
            <img
              src="/imagenes/LagZero.jpeg"
              alt="Logo LagZero"
              width="42"
              height="42"
              className="rounded-3 border border-info"
            />
            <span className="fw-bold fs-4 text-white">
              LAG<span className="text-lz-accent">ZERO</span>
            </span>
          </button>

          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
              {links.map((item) => (
                <li className="nav-item" key={item.id}>
                  <button
                    className={`nav-link btn btn-link ${vista === item.id ? 'text-info fw-bold' : 'text-light'}`}
                    onClick={() => setVista(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <button className="btn btn-outline-info btn-sm" onClick={() => setVista('carrito')}>
                <i className="bi bi-cart3 me-1"></i> Carrito ({carritoCount})
              </button>

              {!usuario ? (
                <>
                  <button className="btn btn-outline-light btn-sm" onClick={() => setVista('login')}>
                    Iniciar Sesión
                  </button>
                  <button className="btn btn-lz btn-sm" onClick={() => setVista('register')}>
                    Crear Cuenta
                  </button>
                </>
              ) : (
                <>
                  {usuario.rol === 'ADMIN' && (
                    <button className="btn btn-warning btn-sm fw-bold" onClick={() => setVista('admin')}>
                      <i className="bi bi-shield-lock me-1"></i> Panel Admin
                    </button>
                  )}
                  <span className="badge bg-dark border border-success text-success py-2 px-3">
                    <i className="bi bi-controller me-1"></i> {usuario.nombre} ({usuario.rol})
                  </span>
                  <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                    Salir
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}