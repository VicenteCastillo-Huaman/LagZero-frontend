import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function Categorias({ productos, agregarAlCarrito, onVerDetalle }) {
  const [categoriaActiva, setCategoriaActiva] = useState(null);

  const infoVisual = {
    Consolas: {
      icono: 'bi-controller',
      color: 'text-info',
      borde: 'border-info',
      desc: 'Consolas de nueva generación, controles inalámbricos y accesorios oficiales.'
    },
    Periféricos: {
      icono: 'bi-keyboard-fill',
      color: 'text-success',
      borde: 'border-success',
      desc: 'Teclados mecánicos, mouses ultraligeros, headsets 7.1 y mousepads pro.'
    },
    'Sillas Gamer': {
      icono: 'bi-person-workspace',
      color: 'text-warning',
      borde: 'border-warning',
      desc: 'Ergonomía competitiva con soporte lumbar y reclinación total para maratones.'
    },
    Hardware: {
      icono: 'bi-gpu-card',
      color: 'text-info',
      borde: 'border-info',
      desc: 'Monitores de alta tasa de refresco, tarjetas gráficas y almacenamiento NVMe.'
    }
  };

  const nombresCategorias = [...new Set(productos.map((p) => p.categoriaNombre || 'Hardware'))];

  const productosFiltrados = categoriaActiva
    ? productos.filter((p) => (p.categoriaNombre || 'Hardware') === categoriaActiva)
    : [];

  return (
    <section className="container my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <span className="badge bg-info text-dark fw-bold mb-2">EXPLORA POR DEPARTAMENTO</span>
          <h2 className="fw-bold text-white m-0">🗂️ Categorías LagZero</h2>
        </div>
        {categoriaActiva && (
          <button className="btn btn-outline-info btn-sm" onClick={() => setCategoriaActiva(null)}>
            ← Ver todas las categorías
          </button>
        )}
      </div>

      <div className="row g-4 mb-5">
        {nombresCategorias.map((cat) => {
          const itemsCat = productos.filter((p) => (p.categoriaNombre || 'Hardware') === cat);
          const precioMin = Math.min(...itemsCat.map((p) => Number(p.precio)));
          const estilo = infoVisual[cat] || infoVisual.Hardware;
          const seleccionada = categoriaActiva === cat;

          return (
            <div className="col-md-6 col-lg-3" key={cat}>
              <div
                className={`card-lz p-4 h-100 d-flex flex-column justify-content-between ${
                  seleccionada ? estilo.borde : ''
                }`}
                style={{ cursor: 'pointer' }}
                onClick={() => setCategoriaActiva(seleccionada ? null : cat)}
              >
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <i className={`bi ${estilo.icono} ${estilo.color} display-5`}></i>
                    <span className="badge bg-dark border border-secondary text-light">
                      {itemsCat.length} productos
                    </span>
                  </div>
                  <h4 className="fw-bold text-white">{cat}</h4>
                  <p className="small text-secondary">{estilo.desc}</p>
                </div>

                <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-center">
                  <small className="text-info fw-bold">
                    Desde ${precioMin.toLocaleString('es-CL')}
                  </small>
                  <button className="btn btn-lz btn-sm">
                    {seleccionada ? 'Viendo' : 'Explorar'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {categoriaActiva && (
        <div>
          <h3 className="fw-bold text-white mb-3">
            Equipamiento en <span className="text-lz-accent">{categoriaActiva}</span>
          </h3>
          <div className="row g-4">
            {productosFiltrados.map((prod) => (
              <ProductCard
                key={prod.id}
                prod={prod}
                agregarAlCarrito={agregarAlCarrito}
                onVerDetalle={onVerDetalle}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}