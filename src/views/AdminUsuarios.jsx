import { useState, useEffect } from 'react';
import { listarUsuarios, actualizarUsuario, eliminarUsuario } from '../services/api.js';

export default function AdminUsuarios({ usuarioActual }) {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState('');

  const cargar = () => listarUsuarios().then(setUsuarios).catch((e) => setError(e.message));
  useEffect(() => { cargar(); }, []);

  const cambiarRol = async (u, rol) => {
    try {
      await actualizarUsuario(u.id, { nombre: u.nombre, email: u.email, rol });
      await cargar();
    } catch (e) { setError(e.message); }
  };

  const eliminar = async (u) => {
    if (!window.confirm(`¿Eliminar a ${u.email}?`)) return;
    try {
      await eliminarUsuario(u.id);
      await cargar();
    } catch (e) { setError(e.message); }
  };

  return (
    <div className="card-lz p-3 table-responsive">
      {error && <div className="alert alert-danger">{error}</div>}
      <table className="table table-dark table-hover align-middle mb-0">
        <thead>
          <tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {usuarios.map((u) => {
            const soyYo = u.email === usuarioActual.email;
            return (
              <tr key={u.id}>
                <td>{u.nombre}</td>
                <td>{u.email}</td>
                <td>
                  <select className="form-select input-lz" value={u.rol} disabled={soyYo} onChange={(e) => cambiarRol(u, e.target.value)}>
                    <option value="CLIENTE">CLIENTE</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </td>
                <td>
                  <button className="btn btn-outline-danger btn-sm" disabled={soyYo} onClick={() => eliminar(u)}>Eliminar</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}