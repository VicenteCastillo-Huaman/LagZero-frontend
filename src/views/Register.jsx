import { useState } from 'react';
import { registrarUsuario } from '../services/api.js';

export default function Register({ setVista }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errores, setErrores] = useState({});
  const [errorServer, setErrorServer] = useState('');
  const [exito, setExito] = useState(false);

  const validar = () => {
    const errs = {};
    if (nombre.trim().length < 3) errs.nombre = 'El nombre debe tener al menos 3 caracteres.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Ingresa un correo electrónico válido.';
    if (password.trim().length < 4) errs.password = 'La contraseña debe tener mínimo 4 caracteres.';
    setErrores(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServer('');
    if (!validar()) return;

    try {
      await registrarUsuario({ nombre, email, password });
      setExito(true);
      setTimeout(() => setVista('login'), 1500);
    } catch (err) {
      setErrorServer(err.message);
    }
  };

  return (
    <section className="container my-5" style={{ maxWidth: '450px' }}>
      <div className="card-lz p-4 shadow-lg">
        <h3 className="fw-bold text-center text-white mb-1">Crear Cuenta Gamer</h3>
        <p className="small text-secondary text-center mb-3">Únete a LagZero para guardar tus pedidos</p>

        {exito && <div className="alert alert-success py-2">¡Cuenta creada! Redirigiendo al login...</div>}
        {errorServer && <div className="alert alert-danger py-2">{errorServer}</div>}

        <form onSubmit={handleSubmit} noValidate autoComplete="off">
          <div className="mb-3">
            <label htmlFor="regNombre" className="form-label">Nombre Completo</label>
            <input
              id="regNombre"
              type="text"
              className={`form-control input-lz ${errores.nombre ? 'is-invalid' : ''}`}
              placeholder="Ej: Bastian Morales"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="regEmail" className="form-label">Correo Electrónico</label>
            <input
              id="regEmail"
              type="email"
              className={`form-control input-lz ${errores.email ? 'is-invalid' : ''}`}
              placeholder="jugador@lagzero.cl"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errores.email && <div className="invalid-feedback">{errores.email}</div>}
          </div>

          <div className="mb-3">
            <label htmlFor="regPass" className="form-label">Contraseña</label>
            <input
              id="regPass"
              type="password"
              className={`form-control input-lz ${errores.password ? 'is-invalid' : ''}`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errores.password && <div className="invalid-feedback">{errores.password}</div>}
          </div>

          <button type="submit" className="btn btn-lz w-100 py-2">Registrarme</button>
        </form>
      </div>
    </section>
  );
}