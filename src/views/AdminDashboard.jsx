import { useState } from 'react';
import { crearProducto, actualizarProducto, eliminarProducto } from '../services/api.js';

export default function AdminDashboard({ productos, recargarProductos, usuario }) {
  const [form, setForm] = useState({
    id: null,
    nombre: '',
    marca: '',
    precio: '',
    stock: '',
    categoriaNombre: 'Periféricos',
    descripcion: '',
    oferta: false
  });
  const [mensaje, setMensaje] = useState('');

  if (!usuario || usuario.rol !== 'ADMIN') {
    return (
      <div className="container my-5">
        <div className="alert alert-danger">Acceso restringido: Solo usuarios con rol ADMIN pueden ver este panel.</div>
      </div>
    );
  }

  const stockCritico = productos.filter((p) => Number(p.stock) <= 3);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      nombre: form.nombre,
      marca: form.marca,
      precio: Number(form.precio),
      stock: Number(form.stock),
      descripcion: form.descripcion,
      oferta: Boolean(form.oferta)
    };

    try {
      if (form.id) {
        await actualizarProducto(form.id, payload);
        setMensaje('Producto actualizado correctamente en MySQL.');
      } else {
        await crearProducto(payload);
        setMensaje('Producto creado correctamente en MySQL.');
      }
      setForm({ id: null, nombre: '', marca: '', precio: '', stock: '', categoriaNombre: 'Periféricos', descripcion: '', oferta: false });
      recargarProductos();
    } catch (err) {
      setMensaje(`Aviso: ${err.message}`);
    }
  };

  const handleEditar = (p) => {
    setForm({
      id: p.id,
      nombre: p.nombre,
      marca: p.marca || '',
      precio: p.precio,
      stock: p.stock,
      categoriaNombre: p.categoriaNombre || 'Periféricos',
      descripcion: p.descripcion || '',
      oferta: Boolean(p.oferta)
    });
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Eliminar este producto del catálogo?')) return;
    try {
      await eliminarProducto(id);
      setMensaje('Producto eliminado.');
      recargarProductos();
    } catch (err) {
      setMensaje(err.message);
    }
  };

  return (
    <section className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-warning m-0">⚙️ Panel Administrativo LagZero</h2>
        <span className="badge bg-danger fs-6">Stock Crítico: {stockCritico.length}</span>
      </div>

      {mensaje && <div className="alert alert-info py-2">{mensaje}</div>}

      <div className="row g-4">
        {/* Formulario CRUD */}
        <div className="col-lg-4">
          <form className="card-lz p-4 border-warning" onSubmit={handleSubmit}>
            <h5 className="fw-bold text-white mb-3">{form.id ? 'Editar Producto' : 'Nuevo Producto Gamer'}</h5>
            <div className="mb-2">
              <label className="form-label small">Nombre</label>
              <input className="form-control input-lz" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
            </div>
            <div className="mb-2">
              <label className="form-label small">Marca</label>
              <input className="form-control input-lz" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} required />
            </div>
            <div className="row g-2 mb-2">
              <div className="col-6">
                <label className="form-label small">Precio (CLP)</label>
                <input type="number" className="form-control input-lz" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required />
              </div>
              <div className="col-6">
                <label className="form-label small">Stock</label>
                <input type="number" className="form-control input-lz" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
              </div>
            </div>
            <div className="mb-2">
              <label className="form-label small">Descripción</label>
              <textarea className="form-control input-lz" rows="2" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </div>
            <div className="form-check mb-3">
              <input id="chkOferta" type="checkbox" className="form-check-input" checked={form.oferta} onChange={(e) => setForm({ ...form, oferta: e.target.checked })} />
              <label htmlFor="chkOferta" className="form-check-label small">Marcar en Oferta</label>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-warning w-100 fw-bold">{form.id ? 'Guardar Cambios' : 'Crear Producto'}</button>
              {form.id && (
                <button type="button" className="btn btn-outline-light" onClick={() => setForm({ id: null, nombre: '', marca: '', precio: '', stock: '', categoriaNombre: 'Periféricos', descripcion: '', oferta: false })}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Tabla de Productos */}
        <div className="col-lg-8">
          <div className="card-lz p-3 table-responsive">
            <table className="table table-dark table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <div className="fw-bold">{p.nombre}</div>
                      <small className="text-secondary">{p.marca}</small>
                    </td>
                    <td className="text-info">${Number(p.precio).toLocaleString('es-CL')}</td>
                    <td>
                      <span className={`badge ${p.stock <= 3 ? 'bg-danger' : 'bg-success'}`}>{p.stock}</span>
                    </td>
                    <td>
                      <button className="btn btn-outline-warning btn-sm me-2" onClick={() => handleEditar(p)}>Editar</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleEliminar(p.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}