import { useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';

export default function Catalogo({ productos, agregarAlCarrito, soloOfertas = false, onVerDetalle }) {
  const [busqueda, setBusqueda] = useState('');
  const [categoriaSel, setCategoriaSel] = useState('TODAS');

  const categoriasUnicas = ['TODAS', ...new Set(productos.map((p) => p.categoriaNombre || 'General'))];

  const filtrados = productos.filter((p) => {
    if (soloOfertas && !p.oferta) return false;
    const coincideTexto =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.marca || '').toLowerCase().includes(busqueda.toLowerCase());
    const coincideCat = categoriaSel === 'TODAS' || (p.categoriaNombre || 'General') === categoriaSel;
    return coincideTexto && coincideCat;
  });

  return (
    <section className="container my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h2 className="fw-bold m-0 text-white">
          {soloOfertas ? '🔥 Ofertas Flash LagZero' : '🎮 Catálogo Gamer'}
        </h2>
        <div className="d-flex gap-2 flex-wrap">
          <input
            type="search"
            className="form-control input-lz"
            placeholder="Buscar teclado, mouse, consola..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{ minWidth: '240px' }}
          />
          <select
            className="form-select input-lz"
            value={categoriaSel}
            onChange={(e) => setCategoriaSel(e.target.value)}
          >
            {categoriasUnicas.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-4">
        {filtrados.length === 0 ? (
          <div className="col-12 text-center py-5 text-secondary">
            No se encontraron productos con ese filtro.
          </div>
        ) : (
          filtrados.map((prod) => (
            <ProductCard
              key={prod.id}
              prod={prod}
              agregarAlCarrito={agregarAlCarrito}
              onVerDetalle={onVerDetalle}
            />
          ))
        )}
      </div>
    </section>
  );
}