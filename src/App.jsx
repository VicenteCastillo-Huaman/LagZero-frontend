import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProductModal from './components/ProductModal.jsx';
import Home from './views/Home.jsx';
import Catalogo from './views/Catalogo.jsx';
import Categorias from './views/Categorias.jsx';
import Login from './views/Login.jsx';
import Register from './views/Register.jsx';
import Carrito from './views/Carrito.jsx';
import AdminDashboard from './views/AdminDashboard.jsx';
import { Blog, Nosotros, Contacto } from './views/InfoPages.jsx';
import { obtenerProductos } from './services/api.js';
import { productosRespaldo } from './data/productosData.js';

const RUTAS_A_VISTA = {
  '/': 'home',
  '/inicio': 'home',
  '/catalogo': 'catalogo',
  '/categorias': 'categorias',
  '/ofertas': 'ofertas',
  '/blog': 'blog',
  '/nosotros': 'nosotros',
  '/contacto': 'contacto',
  '/carrito': 'carrito',
  '/login': 'login',
  '/registro': 'register',
  '/admin': 'admin'
};

const VISTA_A_RUTA = {
  home: '/',
  catalogo: '/catalogo',
  categorias: '/categorias',
  ofertas: '/ofertas',
  blog: '/blog',
  nosotros: '/nosotros',
  contacto: '/contacto',
  carrito: '/carrito',
  login: '/login',
  register: '/registro',
  admin: '/admin'
};

const TITULOS_VISTA = {
  home: 'LAGZERO | Equipa tu juego',
  catalogo: 'Catálogo Gamer | LAGZERO',
  categorias: 'Categorías | LAGZERO',
  ofertas: 'Ofertas Flash | LAGZERO',
  blog: 'Blog Gamer | LAGZERO',
  nosotros: 'Nosotros | LAGZERO',
  contacto: 'Contacto | LAGZERO',
  carrito: 'Tu Carrito | LAGZERO',
  login: 'Iniciar Sesión | LAGZERO',
  register: 'Crear Cuenta | LAGZERO',
  admin: 'Panel Administrador | LAGZERO'
};

export default function App() {
  const [vista, setVistaState] = useState(() => {
    const path = window.location.pathname.toLowerCase();
    return RUTAS_A_VISTA[path] || 'home';
  });

  const [productos, setProductos] = useState(productosRespaldo);
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('lagzero_carrito');
    return guardado ? JSON.parse(guardado) : [];
  });
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem('usuario');
    return guardado ? JSON.parse(guardado) : null;
  });

  useEffect(() => {
    localStorage.setItem('lagzero_carrito', JSON.stringify(carrito));
  }, [carrito]);

  const setVista = (nuevaVista) => {
    setVistaState(nuevaVista);
    const nuevaRuta = VISTA_A_RUTA[nuevaVista] || '/';
    if (window.location.pathname !== nuevaRuta) {
      window.history.pushState({ vista: nuevaVista }, '', nuevaRuta);
    }
    document.title = TITULOS_VISTA[nuevaVista] || 'LAGZERO | Equipa tu juego';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.title = TITULOS_VISTA[vista] || 'LAGZERO | Equipa tu juego';
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      setVistaState(RUTAS_A_VISTA[path] || 'home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [vista]);

  const cargarProductos = async () => {
    try {
      const data = await obtenerProductos();
      if (Array.isArray(data) && data.length > 0) {
        setProductos(
          data.map((p, idx) => ({
            ...p,
            categoriaNombre: p.categoria?.nombre || p.categoriaNombre || 'Hardware',
            imagen: p.imagen || productosRespaldo[idx % productosRespaldo.length].imagen,
            galeria: p.galeria || [p.imagen || productosRespaldo[idx % productosRespaldo.length].imagen]
          }))
        );
      }
    } catch {
      // Mantiene respaldo local con todas las fotos mientras se levanta el backend
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const actualizarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + delta } : item))
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    localStorage.removeItem('lagzero_carrito');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
    setVista('home');
  };

  const carritoCount = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        vista={vista}
        setVista={setVista}
        usuario={usuario}
        handleLogout={handleLogout}
        carritoCount={carritoCount}
      />

      <main className="flex-grow-1">
        {vista === 'home' && (
          <Home
            productos={productos}
            agregarAlCarrito={agregarAlCarrito}
            setVista={setVista}
            onVerDetalle={setProductoSeleccionado}
          />
        )}
        {vista === 'catalogo' && (
          <Catalogo
            productos={productos}
            agregarAlCarrito={agregarAlCarrito}
            onVerDetalle={setProductoSeleccionado}
          />
        )}
        {vista === 'categorias' && (
          <Categorias
            productos={productos}
            agregarAlCarrito={agregarAlCarrito}
            onVerDetalle={setProductoSeleccionado}
          />
        )}
        {vista === 'ofertas' && (
          <Catalogo
            productos={productos}
            agregarAlCarrito={agregarAlCarrito}
            soloOfertas={true}
            onVerDetalle={setProductoSeleccionado}
          />
        )}
        {vista === 'blog' && <Blog />}
        {vista === 'nosotros' && <Nosotros />}
        {vista === 'contacto' && <Contacto />}
        {vista === 'carrito' && (
          <Carrito
            carrito={carrito}
            actualizarCantidad={actualizarCantidad}
            eliminarDelCarrito={eliminarDelCarrito}
            vaciarCarrito={vaciarCarrito}
            usuario={usuario}
            setVista={setVista}
          />
        )}
        {vista === 'login' && <Login setUsuario={setUsuario} setVista={setVista} />}
        {vista === 'register' && <Register setVista={setVista} />}
        {vista === 'admin' && (
          <AdminDashboard productos={productos} recargarProductos={cargarProductos} usuario={usuario} />
        )}
      </main>

      <ProductModal
        producto={productoSeleccionado}
        onClose={() => setProductoSeleccionado(null)}
        agregarAlCarrito={agregarAlCarrito}
      />

      <Footer setVista={setVista} />
    </div>
  );
}