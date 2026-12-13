import { useState, useEffect } from 'react';

export default function ProductModal({ producto, onClose, agregarAlCarrito }) {
  const [imgActiva, setImgActiva] = useState(0);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    setImgActiva(0);
    setCantidad(1);
  }, [producto]);

  if (!producto) return null;

  const galeria = producto.galeria && producto.galeria.length > 0 ? producto.galeria : [producto.imagen];
  const precioAnterior = producto.oferta ? Math.round(Number(producto.precio) * 1.15) : null;

  const handleAgregar = () => {
    for (let i = 0; i < cantidad; i++) {
      agregarAlCarrito(producto);
    }
    onClose();
  };

  return (
    <div className="lz-modal-backdrop" onClick={onClose}>
      <div className="lz-modal-card p-4 p-md-5 position-relative" onClick={(e) => e.stopPropagation()}>
        {/* Botón Cerrar */}
        <button
          className="btn btn-outline-secondary btn-sm rounded-circle position-absolute top-0 end-0 m-3"
          style={{ width: '36px', height: '36px' }}
          onClick={onClose}
          aria-label="Cerrar vista previa"
        >
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="row g-4 align-items-center">
          {/* Columna Izquierda: Foto Principal + Miniaturas */}
          <div className="col-lg-6">
            <div
              className="rounded-4 border border-secondary overflow-hidden d-flex align-items-center justify-content-center mb-3"
              style={{ height: '330px', backgroundColor: '#0b0f14' }}
            >
              <img
                src={galeria[imgActiva]}
                alt={producto.nombre}
                className="img-fluid"
                style={{ maxHeight: '100%', width: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Miniaturas de galería */}
            <div className="d-flex gap-2 justify-content-center flex-wrap">
              {galeria.map((imgUrl, index) => (
                <button
                  key={index}
                  type="button"
                  className={`lz-thumb-btn ${imgActiva === index ? 'active' : ''}`}
                  onClick={() => setImgActiva(index)}
                >
                  <img src={imgUrl} alt={`Vista ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Columna Derecha: Ficha Técnica Completa */}
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-info fw-bold text-uppercase small">{producto.marca}</span>
              <span className="badge bg-dark border border-secondary text-secondary">
                SKU {producto.sku || `LZ-${1000 + producto.id}`}
              </span>
            </div>

            <h3 className="fw-bold text-white mb-2">{producto.nombre}</h3>

            {/* Rating con estrellas */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="text-warning small">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-half"></i>
              </div>
              <small className="text-secondary">
                {producto.rating || '4.9'} ({producto.resenas || 18} opiniones) · Vendido por{' '}
                <span className="badge bg-info text-dark">LagZero Oficial</span>
              </small>
            </div>

            <hr className="border-secondary" />

            {/* Bloque de Precio + Oferta */}
            <div className="my-3">
              <div className="d-flex align-items-center gap-2">
                {producto.oferta && <span className="badge bg-success text-dark fw-bold fs-6">-15%</span>}
                <h2 className="fw-bold text-white m-0">${Number(producto.precio).toLocaleString('es-CL')} CLP</h2>
              </div>
              {precioAnterior && (
                <small className="text-secondary text-decoration-line-through">
                  ${precioAnterior.toLocaleString('es-CL')} CLP
                </small>
              )}
              <div className="mt-2">
                <span className="badge border border-info text-info bg-transparent">
                  <i className="bi bi-truck me-1"></i> Despacho Express en 24-48h
                </span>
              </div>
            </div>

            {/* Descripción y Especificaciones */}
            <p className="small text-light opacity-75 mb-3">{producto.descripcion}</p>

            {producto.especificaciones && (
              <div className="p-3 rounded-3 border border-secondary mb-3" style={{ backgroundColor: '#0f141c' }}>
                <small className="text-info fw-bold d-block mb-2">Especificaciones Destacadas:</small>
                <ul className="small text-secondary mb-0 ps-3">
                  {producto.especificaciones.map((esp, i) => (
                    <li key={i}>{esp}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stock y Selector de Cantidad */}
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className={`small fw-bold ${producto.stock <= 3 ? 'text-danger' : 'text-success'}`}>
                {producto.stock > 0 ? `Stock disponible: ${producto.stock} unidades` : 'Sin stock disponible'}
              </span>

              {producto.stock > 0 && (
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => setCantidad((c) => Math.max(1, c - 1))}
                  >
                    -
                  </button>
                  <span className="fw-bold px-2">{cantidad}</span>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => setCantidad((c) => Math.min(producto.stock, c + 1))}
                  >
                    +
                  </button>
                </div>
              )}
            </div>

            {/* Botón Principal */}
            <button
              type="button"
              className="btn btn-lz w-100 py-2 fs-6"
              disabled={producto.stock <= 0}
              onClick={handleAgregar}
            >
              <i className="bi bi-cart-plus me-2"></i>
              {producto.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}