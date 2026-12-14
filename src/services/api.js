const API_URL = 'http://localhost:8080/api/v1';

const authHeaders = () => {
  const token = localStorage.getItem('token');
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : { 'Content-Type': 'application/json' };
};

const obtenerUsuariosLocales = () => {
  const data = localStorage.getItem('lagzero_usuarios_local');
  return data
    ? JSON.parse(data)
    : [
        { nombre: 'Admin LagZero', email: 'admin@lagzero.cl', password: 'admin', rol: 'ADMIN' },
        { nombre: 'Cliente Prueba', email: 'cliente@lagzero.cl', password: '1234', rol: 'CLIENTE' }
      ];
};

// --- AUTENTICACIÓN ---
export async function loginUsuario(email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) throw new Error('Credenciales incorrectas');
    return await res.json();
  } catch (err) {
    if (err.message === 'Failed to fetch') {
      const usuarios = obtenerUsuariosLocales();
      const encontrado = usuarios.find((u) => u.email === email && u.password === password);
      if (!encontrado) throw new Error('Credenciales incorrectas');
      return {
        token: 'jwt-local-demo-token',
        nombre: encontrado.nombre,
        email: encontrado.email,
        rol: encontrado.rol
      };
    }
    throw err;
  }
}

export async function registrarUsuario(nombre, email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password })
    });
    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || 'Error al registrar usuario');
    }
    return await res.json();
  } catch (err) {
    if (err.message === 'Failed to fetch') {
      const usuarios = obtenerUsuariosLocales();
      if (usuarios.some((u) => u.email === email)) {
        throw new Error('Ese correo ya está registrado');
      }
      usuarios.push({ nombre, email, password, rol: 'CLIENTE' });
      localStorage.setItem('lagzero_usuarios_local', JSON.stringify(usuarios));
      return { mensaje: 'Cuenta creada correctamente' };
    }
    throw err;
  }
}

export async function loginConGoogle({ credential, nombre, email }) {
  try {
    const res = await fetch(`${API_URL}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential, nombre, email })
    });
    if (!res.ok) throw new Error('Error validando cuenta Google en backend');
    return await res.json();
  } catch (err) {
    if (err.message === 'Failed to fetch') {
      return {
        token: credential,
        nombre,
        email,
        rol: 'CLIENTE'
      };
    }
    throw err;
  }
}

// --- PRODUCTOS (CRUD) ---
export async function obtenerProductos() {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error('Error al cargar productos');
  return await res.json();
}

export async function crearProducto(producto) {
  const res = await fetch(`${API_URL}/productos`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(producto)
  });
  if (!res.ok) throw new Error('No autorizado o error al crear producto');
  return await res.json();
}

export async function actualizarProducto(id, producto) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(producto)
  });
  if (!res.ok) throw new Error('Error al actualizar producto');
  return await res.json();
}

export async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Error al eliminar producto');
}

// --- BOLETAS / COMPRAS ---
export async function crearBoleta(boletaData) {
  try {
    const res = await fetch(`${API_URL}/boletas`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(boletaData)
    });
    if (!res.ok) throw new Error('Error al procesar la compra');
    return await res.json();
  } catch (err) {
    if (err.message === 'Failed to fetch') {
      return {
        id: Math.floor(1000 + Math.random() * 9000),
        total: boletaData.total,
        estado: 'PAGADA_LOCAL'
      };
    }
    throw err;
  }
}

// --- PASARELA DE PAGO (MERCADO PAGO / WEBPAY) ---
export async function iniciarPagoMercadoPago(items, usuario) {
  try {
    const res = await fetch(`${API_URL}/pagos/crear-preferencia`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        items: items.map((i) => ({
          id: i.id,
          title: i.nombre,
          quantity: i.cantidad,
          unit_price: i.precio
        })),
        payerEmail: usuario?.email || 'cliente@lagzero.cl'
      })
    });
    if (!res.ok) throw new Error('Backend pagos no disponible');
    return await res.json();
  } catch {
    return { modoSandboxLocal: true };
  }
}

async function peticionAdmin(ruta, opciones = {}) {
  const res = await fetch(`${API_URL}${ruta}`, { ...opciones, headers: authHeaders() });
  if (!res.ok) throw new Error(`Error ${res.status}. Prueba cerrar sesión y volver a entrar.`);
  return res.status === 204 ? null : res.json();
}

export const listarBoletas = () => peticionAdmin('/boletas');
export const listarUsuarios = () => peticionAdmin('/usuarios');
export const actualizarUsuario = (id, datos) =>
  peticionAdmin(`/usuarios/${id}`, { method: 'PUT', body: JSON.stringify(datos) });
export const eliminarUsuario = (id) => peticionAdmin(`/usuarios/${id}`, { method: 'DELETE' });