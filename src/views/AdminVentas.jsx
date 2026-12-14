import { useState, useEffect } from 'react';
import { listarBoletas } from '../services/api.js';

export default function AdminVentas() {
  const [boletas, setBoletas] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    listarBoletas().then(setBoletas).catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="alert alert-danger">{error}</div>;

  const total = boletas.reduce((suma, b) => suma + b.total, 0);

  return (
    <div className="card-lz p-3 table-responsive">
      <h5 className="text-white">{boletas.length} ventas · ${total.toLocaleString('es-CL')}</h5>
      <table className="table table-dark table-hover align-middle mb-0">
        <thead>
          <tr><th>Folio</th><th>Fecha</th><th>Cliente</th><th>Productos</th><th>Pago</th><th>Total</th></tr>
        </thead>
        <tbody>
          {boletas.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{new Date(b.fecha).toLocaleString('es-CL')}</td>
              <td>{b.usuarioEmail}</td>
              <td>{b.resumenItems}</td>
              <td>{b.metodoPago}</td>
              <td>${b.total.toLocaleString('es-CL')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}