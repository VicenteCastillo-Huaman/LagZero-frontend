import { useState, useEffect } from 'react';
import { crearBoleta, iniciarPagoMercadoPago } from '../services/api.js';

export default function Carrito({
  carrito,
  actualizarCantidad,
  eliminarDelCarrito,
  vaciarCarrito,
  usuario,
  setVista
}) {
  const [metodoPago, setMetodoPago] = useState('mercadopago');
  const [procesando, setProcesando] = useState(false);
  const [mostrarPasarela, setMostrarPasarela] = useState(false);
  const [esperandoMercadoPago, setEsperandoMercadoPago] = useState(false);
  const [urlMercadoPago, setUrlMercadoPago] = useState('');
  const [boletaGenerada, setBoletaGenerada] = useState(null);
  const [errorPago, setErrorPago] = useState('');

  const [tarjeta, setTarjeta] = useState({
    numero: '4507 9900 0000 4905',
    titular: usuario?.nombre || 'VICENTE CASTILLO',
    expiracion: '12/28',
    cvv: '123',
    cuotas: '1'
  });

  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const envio = subtotal > 0 && subtotal < 100000 ? 4990 : 0;
  const total = subtotal + envio;

  const formatearCLP = (valor) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(valor);

  // Registra la boleta en Spring Boot y muestra el comprobante en LagZero
  const registrarYMostrarBoletaMP = async (paymentId = null) => {
    setProcesando(true);
    let folioFinal = paymentId || Math.floor(100000 + Math.random() * 900000);

    try {
      const boleta = await crearBoleta({
        usuarioEmail: usuario?.email || 'cliente@lagzero.cl',
        metodoPago: 'Mercado Pago Checkout Pro',
        total,
        detalles: carrito.map((item) => ({
          productoId: item.id,
          nombreProducto: item.nombre,
          cantidad: item.cantidad,
          precioUnitario: item.precio
        }))
      });
      if (boleta?.id) {
        folioFinal = boleta.id;
      }
    } catch {
      // Si falla el registro remoto, igualmente emite el comprobante local
    }

    setBoletaGenerada({
      folio: folioFinal,
      fecha: new Date().toLocaleString('es-CL'),
      cliente: usuario?.nombre || 'Cliente LagZero',
      email: usuario?.email || '',
      metodo: 'Mercado Pago Checkout Pro',
      ultimosDigitos: 'MP-OK',
      items: [...carrito],
      total
    });

    setEsperandoMercadoPago(false);
    setProcesando(false);
    vaciarCarrito();
  };

  // Detecta el regreso automático por URL (?pago=exito)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const estadoPago = params.get('pago');
    const paymentId = params.get('payment_id') || params.get('collection_id');

    if (estadoPago === 'exito' && carrito.length > 0) {
      registrarYMostrarBoletaMP(paymentId);
      window.history.replaceState({}, '', '/carrito');
    } else if (estadoPago === 'error') {
      setErrorPago('El pago en Mercado Pago fue rechazado o cancelado.');
      window.history.replaceState({}, '', '/carrito');
    }
  }, []);

  const handleIniciarCheckout = async () => {
    setErrorPago('');
    if (!usuario) {
      setErrorPago('Debes iniciar sesión (con tu cuenta o con Google) para completar la compra.');
      return;
    }

    setProcesando(true);
    try {
      if (metodoPago === 'mercadopago') {
        const respuestaMP = await iniciarPagoMercadoPago(carrito, usuario);
        const linkMP = respuestaMP?.sandbox_init_point || respuestaMP?.init_point;

        if (linkMP) {
          setUrlMercadoPago(linkMP);
          setEsperandoMercadoPago(true);
          window.open(linkMP, '_blank', 'noopener,noreferrer');
          return;
        }
      }
      setMostrarPasarela(true);
    } catch (err) {
      setErrorPago(err.message);
    } finally {
      setProcesando(false);
    }
  };

  const handleConfirmarPagoTarjeta = async (e) => {
    e.preventDefault();
    setErrorPago('');

    const soloDigitos = tarjeta.numero.replace(/\s+/g, '');
    if (soloDigitos.length < 15 || tarjeta.cvv.length < 3 || !tarjeta.titular.trim()) {
      setErrorPago('Verifica los datos de la tarjeta de prueba.');
      return;
    }

    setProcesando(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const boleta = await crearBoleta({
        usuarioEmail: usuario.email,
        metodoPago: metodoPago === 'mercadopago' ? 'Mercado Pago Checkout' : 'Webpay Plus Transbank',
        total,
        detalles: carrito.map((item) => ({
          productoId: item.id,
          nombreProducto: item.nombre,
          cantidad: item.cantidad,
          precioUnitario: item.precio
        }))
      });

      setBoletaGenerada({
        folio: boleta.id || Math.floor(100000 + Math.random() * 900000),
        fecha: new Date().toLocaleString('es-CL'),
        cliente: usuario.nombre,
        email: usuario.email,
        metodo: metodoPago === 'mercadopago' ? 'Mercado Pago' : 'Webpay Plus',
        ultimosDigitos: soloDigitos.slice(-4),
        items: [...carrito],
        total
      });

      setMostrarPasarela(false);
      vaciarCarrito();
    } catch (err) {
      setErrorPago('Error al registrar la orden: ' + err.message);
    } finally {
      setProcesando(false);
    }
  };

  if (boletaGenerada) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-7">
            <div className="card-lz p-4 p-md-5 border-success shadow-lg">
              <div className="text-center mb-4">
                <span className="badge bg-success px-3 py-2 mb-2">PAGO APROBADO</span>
                <h3 className="fw-bold text-white">Comprobante Electrónico LAGZERO</h3>
                <p className="text-secondary small mb-0">
                  Folio N° <strong className="text-info">#{boletaGenerada.folio}</strong> ·{' '}
                  {boletaGenerada.fecha}
                </p>
              </div>

              <div className="bg-dark rounded p-3 mb-4 border border-secondary">
                <div className="row small text-light">
                  <div className="col-6">
                    <span className="text-secondary d-block">Cliente:</span>
                    <strong>{boletaGenerada.cliente}</strong>
                  </div>
                  <div className="col-6 text-end">
                    <span className="text-secondary d-block">Medio de Pago:</span>
                    <strong>
                      {boletaGenerada.metodo} ({boletaGenerada.ultimosDigitos})
                    </strong>
                  </div>
                </div>
              </div>

              <ul className="list-group list-group-flush mb-4">
                {boletaGenerada.items.map((item) => (
                  <li
                    key={item.id}
                    className="list-group-item bg-transparent text-light d-flex justify-content-between border-secondary px-0"
                  >
                    <span>
                      {item.cantidad}x {item.nombre}
                    </span>
                    <span className="fw-bold">{formatearCLP(item.precio * item.cantidad)}</span>
                  </li>
                ))}
              </ul>

              <div className="d-flex justify-content-between align-items-center border-top border-secondary pt-3 mb-4">
                <span className="h5 text-white mb-0">Total Pagado</span>
                <span className="h4 fw-bold text-success mb-0">
                  {formatearCLP(boletaGenerada.total)}
                </span>
              </div>

              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-lz fw-bold px-4"
                  onClick={() => {
                    setBoletaGenerada(null);
                    setVista('catalogo');
                  }}
                >
                  Seguir Comprando
                </button>
                <button className="btn btn-outline-light" onClick={() => window.print()}>
                  Imprimir Boleta
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-white mb-4">Carrito de Compras</h2>

      {errorPago && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{errorPago}</span>
          {!usuario && (
            <button className="btn btn-sm btn-danger" onClick={() => setVista('login')}>
              Ir a Iniciar Sesión
            </button>
          )}
        </div>
      )}

      {carrito.length === 0 ? (
        <div className="card-lz p-5 text-center">
          <h4 className="text-white mb-2">Tu carrito está vacío</h4>
          <p className="text-secondary mb-4">
            Explora consolas, periféricos y hardware competitivo en nuestro catálogo.
          </p>
          <button className="btn btn-lz fw-bold px-4" onClick={() => setVista('catalogo')}>
            Explorar Catálogo
          </button>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card-lz p-3 p-md-4">
              {carrito.map((item) => (
                <div
                  key={item.id}
                  className="d-flex flex-wrap align-items-center justify-content-between border-bottom border-secondary py-3 gap-3"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      style={{ width: '70px', height: '70px', objectFit: 'cover' }}
                      className="rounded border border-secondary"
                    />
                    <div>
                      <h6 className="text-white fw-bold mb-1">{item.nombre}</h6>
                      <span className="text-info small fw-semibold">
                        {formatearCLP(item.precio)} c/u
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary text-white"
                      onClick={() => actualizarCantidad(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="px-2 text-white fw-bold">{item.cantidad}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary text-white"
                      onClick={() => actualizarCantidad(item.id, 1)}
                    >
                      +
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger ms-2"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card-lz p-4">
              <h5 className="text-white fw-bold mb-3">Resumen de Orden</h5>

              <div className="d-flex justify-content-between text-secondary small mb-2">
                <span>Subtotal</span>
                <span className="text-white">{formatearCLP(subtotal)}</span>
              </div>
              <div className="d-flex justify-content-between text-secondary small mb-3">
                <span>Despacho Chile</span>
                <span className="text-success">
                  {envio === 0 ? 'GRATIS' : formatearCLP(envio)}
                </span>
              </div>
              <div className="d-flex justify-content-between border-top border-secondary pt-3 mb-4">
                <span className="fw-bold text-white">Total a Pagar</span>
                <span className="h5 fw-bold text-info mb-0">{formatearCLP(total)}</span>
              </div>

              <label className="form-label text-light small fw-semibold">
                Selecciona Pasarela de Pago:
              </label>
              <div className="d-grid gap-2 mb-4">
                <button
                  type="button"
                  className={`btn text-start d-flex justify-content-between align-items-center ${
                    metodoPago === 'mercadopago'
                      ? 'btn-info text-dark fw-bold'
                      : 'btn-outline-secondary text-light'
                  }`}
                  onClick={() => setMetodoPago('mercadopago')}
                >
                  <span>Mercado Pago (Crédito / Débito)</span>
                  <span className="badge bg-dark text-info">Recomendado</span>
                </button>

                <button
                  type="button"
                  className={`btn text-start d-flex justify-content-between align-items-center ${
                    metodoPago === 'webpay'
                      ? 'btn-info text-dark fw-bold'
                      : 'btn-outline-secondary text-light'
                  }`}
                  onClick={() => setMetodoPago('webpay')}
                >
                  <span>Webpay Plus (Transbank)</span>
                  <span className="badge bg-dark text-light">Redcompra</span>
                </button>
              </div>

              <button
                className="btn btn-lz w-100 fw-bold py-2"
                disabled={procesando}
                onClick={handleIniciarCheckout}
              >
                {procesando
                  ? 'Conectando pasarela...'
                  : metodoPago === 'mercadopago'
                  ? `Pagar con Mercado Pago (${formatearCLP(total)})`
                  : `Pagar con Webpay Plus (${formatearCLP(total)})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIRMACIÓN MIENTRAS PAGAS EN LA PESTAÑA DE MERCADO PAGO */}
      {esperandoMercadoPago && (
        <div
          className="modal d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-white border-info shadow-lg">
              <div className="modal-header border-secondary">
                <div>
                  <span className="badge bg-info text-dark mb-1">
                    MERCADO PAGO ABIERTO EN OTRA PESTAÑA
                  </span>
                  <h5 className="modal-title fw-bold">
                    Completa tu pago de {formatearCLP(total)}
                  </h5>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setEsperandoMercadoPago(false)}
                />
              </div>

              <div className="modal-body text-center py-4">
                <p className="text-light mb-3">
                  Se abrió la pasarela oficial de <strong>Mercado Pago Sandbox</strong> en una nueva pestaña.
                </p>
                <div className="alert alert-secondary py-2 small text-start mb-4">
                  1. Completa el pago en la pestaña de Mercado Pago.<br />
                  2. Cuando veas la pantalla verde <strong>"¡Listo! Tu pago ya se acreditó"</strong>, regresa aquí y presiona el botón verde.
                </div>

                <div className="d-grid gap-2">
                  <button
                    type="button"
                    className="btn btn-success fw-bold py-2"
                    disabled={procesando}
                    onClick={() => registrarYMostrarBoletaMP()}
                  >
                    {procesando
                      ? 'Generando comprobante...'
                      : '✓ Ya pagué — Generar mi Boleta LAGZERO'}
                  </button>

                  {urlMercadoPago && (
                    <a
                      href={urlMercadoPago}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-info btn-sm mt-1"
                    >
                      Volver a abrir ventana de Mercado Pago
                    </a>
                  )}
                </div>
              </div>

              <div className="modal-footer border-secondary">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setEsperandoMercadoPago(false)}
                >
                  Cancelar operación
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL SIMULADO PARA WEBPAY PLUS */}
      {mostrarPasarela && (
        <div
          className="modal d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.82)' }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-white border-info">
              <div className="modal-header border-secondary">
                <div>
                  <span className="badge bg-info text-dark mb-1">
                    {metodoPago === 'mercadopago'
                      ? 'MERCADO PAGO CHECKOUT SANDBOX'
                      : 'TRANSBANK WEBPAY PLUS SANDBOX'}
                  </span>
                  <h5 className="modal-title fw-bold">
                    Total a autorizar: {formatearCLP(total)}
                  </h5>
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setMostrarPasarela(false)}
                />
              </div>

              <form onSubmit={handleConfirmarPagoTarjeta}>
                <div className="modal-body">
                  <div className="alert alert-secondary py-2 small">
                    Tarjeta de prueba preconfigurada para entorno Sandbox. Puedes aprobar el pago
                    directamente.
                  </div>

                  <div className="mb-3">
                    <label className="form-label small text-secondary">Número de Tarjeta</label>
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      value={tarjeta.numero}
                      onChange={(e) => setTarjeta({ ...tarjeta, numero: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label small text-secondary">Nombre del Titular</label>
                    <input
                      type="text"
                      className="form-control bg-black text-white border-secondary"
                      value={tarjeta.titular}
                      onChange={(e) => setTarjeta({ ...tarjeta, titular: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-2">
                    <div className="col-4">
                      <label className="form-label small text-secondary">Vencimiento</label>
                      <input
                        type="text"
                        className="form-control bg-black text-white border-secondary"
                        value={tarjeta.expiracion}
                        onChange={(e) => setTarjeta({ ...tarjeta, expiracion: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-4">
                      <label className="form-label small text-secondary">CVV</label>
                      <input
                        type="password"
                        maxLength="4"
                        className="form-control bg-black text-white border-secondary"
                        value={tarjeta.cvv}
                        onChange={(e) => setTarjeta({ ...tarjeta, cvv: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-4">
                      <label className="form-label small text-secondary">Cuotas</label>
                      <select
                        className="form-select bg-black text-white border-secondary"
                        value={tarjeta.cuotas}
                        onChange={(e) => setTarjeta({ ...tarjeta, cuotas: e.target.value })}
                      >
                        <option value="1">Sin cuotas</option>
                        <option value="3">3 cuotas</option>
                        <option value="6">6 cuotas</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setMostrarPasarela(false)}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-success fw-bold px-4" disabled={procesando}>
                    {procesando ? 'Autorizando con banco...' : `Autorizar Pago ${formatearCLP(total)}`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}