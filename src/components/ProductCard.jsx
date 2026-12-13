export default function ProductCard({ prod, agregarAlCarrito, onVerDetalle }) {
  const precioAnterior = prod.oferta ? Math.round(Number(prod.precio) * 1.15) : null;

  return (
    <article className="col-sm-6 col-md-4 col-lg-3">
      <div className="card card-lz h-100 p-3 d-flex flex-column justify-content-between">
        <div>
          {/* Imagen con hover y botón Vista Previa */}
          <div className="product-img-wrapper mb-3" onClick={() => onVerDetalle(prod)}>
            <img src={prod.imagen} alt={prod.nombre} loading="lazy" />
            <button
              type="button"
              className="btn-vista-previa"
              onClick={(e) => {
                e.stopPropagation();
                onVerDetalle(prod);
              }}
            >
              <i className="bi bi-eye me-1"></i> Vista Previa
            </button>
          </div>

          {/* Badges */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="badge bg-info text-dark">{prod.categoriaNombre || 'Hardware'}</span>
            {prod.stock <= 3 && prod.stock > 0 ? (
              <span className="badge bg-danger">¡Últimas {prod.stock}!</span>
            ) : (
              prod.oferta && <span className="badge bg-success text-dark fw-bold">-15% OFERTA</span>
            )}
          </div>

          {/* Marca, Nombre y Estrellas */}
          <small className="text-secondary fw-bold d-block">{prod.marca}</small>
          <h6
            className="fw-bold text-white mb-1"
            style={{ cursor: 'pointer' }}
            onClick={() => onVerDetalle(prod)}
          >
            {prod.nombre}
          </h6>
          <div className="small text-warning mb-2">
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-half me-1"></i>
            <span className="text-secondary">
              {prod.rating || '4.9'} ({prod.resenas || 14})
            </span>
          </div>
        </div>

        {/* Precio y Botón */}
        <div className="pt-2">
          <div className="d-flex align-items-baseline gap-2 mb-2">
            <h5 className="fw-bold text-success m-0">${Number(prod.precio).toLocaleString('es-CL')}</h5>
            {precioAnterior && (
              <small className="text-secondary text-decoration-line-through">
                ${precioAnterior.toLocaleString('es-CL')}
              </small>
            )}
          </div>

          <button
            className="btn btn-lz w-100 btn-sm py-2"
            disabled={prod.stock <= 0}
            onClick={() => agregarAlCarrito(prod)}
          >
            <i className="bi bi-cart3 me-1"></i>
            {prod.stock > 0 ? 'Agregar al Carrito' : 'Sin Stock'}
          </button>
        </div>
      </div>
    </article>
  );
}