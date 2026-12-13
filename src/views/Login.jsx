import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { loginUsuario, loginConGoogle } from '../services/api.js';

function decodificarJwtGoogle(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  );
  return JSON.parse(jsonPayload);
}

export default function Login({ setUsuario, setVista }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [validado, setValidado] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidado(true);
    setError('');
    if (!email.includes('@') || password.length < 4) return;

    try {
      const data = await loginUsuario(email, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data));
      setUsuario(data);
      setVista(data.rol === 'ADMIN' ? 'admin' : 'home');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const perfilGoogle = decodificarJwtGoogle(credentialResponse.credential);
      const data = await loginConGoogle({
        credential: credentialResponse.credential,
        nombre: perfilGoogle.name,
        email: perfilGoogle.email
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('usuario', JSON.stringify(data));
      setUsuario(data);
      setVista('home');
    } catch (err) {
      setError('No se pudo completar el acceso con Google: ' + err.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card-lz p-4 p-md-5 shadow-lg">
            <div className="text-center mb-4">
              <h3 className="fw-bold text-white">Acceso LagZero</h3>
              <p className="text-secondary small">Inicia sesión como Cliente o Administrador</p>
            </div>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleSubmit} noValidate autoComplete="off">
              <div className="mb-3">
                <label htmlFor="loginEmail" className="form-label text-light small">
                  Correo Electrónico
                </label>
                <input
                  id="loginEmail"
                  type="email"
                  className={`form-control bg-dark text-white border-secondary ${
                    validado && !email.includes('@') ? 'is-invalid' : ''
                  }`}
                  placeholder="jugador@lagzero.cl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <div className="invalid-feedback">Ingresa un correo válido.</div>
              </div>

              <div className="mb-4">
                <label htmlFor="loginPass" className="form-label text-light small">
                  Contraseña
                </label>
                <input
                  id="loginPass"
                  type="password"
                  className={`form-control bg-dark text-white border-secondary ${
                    validado && password.length < 4 ? 'is-invalid' : ''
                  }`}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="invalid-feedback">Mínimo 4 caracteres.</div>
              </div>

              <button type="submit" className="btn btn-lz w-100 fw-bold py-2">
                Entrar a LagZero
              </button>
            </form>

            <div className="my-3 text-center text-secondary small">— o continúa con —</div>

            <div className="d-flex justify-content-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Error al conectar con Google')}
                theme="filled_black"
                shape="pill"
                text="signin_with"
              />
            </div>

            <p className="text-center text-secondary small mt-4 mb-0">
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                className="btn btn-link p-0 text-info text-decoration-none"
                onClick={() => setVista('register')}
              >
                Regístrate aquí
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}