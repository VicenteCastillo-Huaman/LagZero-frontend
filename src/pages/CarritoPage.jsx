import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

const CarritoPage = () => {
  const { carrito, actualizarCantidad, eliminarDelCarrito, vaciarCarrito, totalCarrito } = useCarrito();
  const { usuario } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cargandoPago, setCargandoPago] = useState(false);
  const [boletaGenerada, setBoletaGenerada] = useState(null);
  const [errorPago, setErrorPago] = useState("");

  // Detecta el regreso desde Mercado Pago (?pago=exito)
  useEffect(() => {
    const estadoPago = searchParams.get("pago");
    const pagoPendienteRaw = localStorage.getItem("lagzero_pago_pendiente");

    if (estadoPago === "exito" && pagoPendienteRaw && !boletaGenerada) {
      const ordenPendiente = JSON.parse(pagoPendienteRaw);
      localStorage.removeItem("lagzero_pago_pendiente");

      fetch("http://localhost:8080/api/boletas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ordenPendiente),
      })
        .then((res) => res.json())
        .then((boletaGuardada) => {
          setBoletaGenerada(boletaGuardada);
          vaciarCarrito();
          setSearchParams({});
        })
        .catch(() => {
          setErrorPago("El pago fue aprobado, pero hubo un error al registrar la boleta en MySQL.");
        });
    } else if (estadoPago === "error") {
      setErrorPago("El pago en Mercado Pago fue rechazado o cancelado.");
      setSearchParams({});
    }
  }, [searchParams, boletaGenerada, vaciarCarrito, setSearchParams]);

  const handlePagarMercadoPago = async () => {
    if (carrito.length === 0) return;
    setCargandoPago(true);
    setErrorPago("");

    try {
      // Guardamos respaldo temporal de la orden antes de salir a Mercado Pago
      const ordenParaBoleta = {
        usuarioEmail: usuario?.email || "cliente@lagzero.cl",
        metodoPago: "Mercado Pago Checkout Pro",
        total: totalCarrito,
        detalles: carrito.map((item) => ({
          productoId: item.id,
          nombreProducto: item.nombre,
          cantidad: item.cantidad,
        })),
      };
      localStorage.setItem("lagzero_pago_pendiente", JSON.stringify(ordenParaBoleta));

      const response = await fetch("http://localhost:8080/api/pagos/crear-preferencia", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: carrito.map((item) => ({
            id: item.id,
            title: item.nombre,
            quantity: item.cantidad,
            unit_price: item.precio,
          })),
        }),
      });

      const data = await response.json();

      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        setCargandoPago(false);
        setErrorPago(data.error || "No se pudo obtener el enlace de pago de Mercado Pago.");
      }
    } catch (error) {
      setCargandoPago(false);
      setErrorPago("Error de conexión con el backend (verifica que Spring Boot esté corriendo en puerto 8080).");
    }
  };

  if (boletaGenerada) {
    return (
      <div className="container py-5 text-white">
        <div className="mx-auto p-4 p-md-5 rounded-4 border border-success bg-dark" style={{ maxWidth: "650px" }}>
          <div className="text-center mb-4">
            <span className="badge bg-success px-3 py-2 mb-2">PAGO APROBADO</span>
            <h2 className="fw-bold">Comprobante Electrónico LAGZERO</h2>
            <p className="text-secondary mb-0">
              Folio N° <span className="text-info fw-bold">#{boletaGenerada.id}</span> ·{" "}
              {new Date(boletaGenerada.fecha || Date.now()).toLocaleString("es-CL")}
            </p>
          </div>

          <div className="p-3 rounded-3 border border-secondary mb-4 d-flex justify-content-between">
            <div>
              <small className="text-secondary d-block">Cliente:</small>
              <strong>{boletaGenerada.usuarioEmail}</strong>
            </div>
            <div className="text-end">
              <small className="text-secondary d-block">Medio de Pago:</small>
              <strong>{boletaGenerada.metodoPago}</strong>
            </div>
          </div>

          <p className="text-light border-bottom border-secondary pb-3">{boletaGenerada.resumenItems}</p>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <span className="fs-5 fw-bold">Total Pagado</span>
            <span className="fs-3 fw-bold text-success">
              ${Number(boletaGenerada.total).toLocaleString("es-CL")}
            </span>
          </div>

          <div className="d-flex justify-content-center gap-3">
            <Link to="/productos" className="btn btn-success fw-bold px-4">
              Seguir Comprando
            </Link>
            <button onClick={() => window.print()} className="btn btn-outline-light px-4">
              Imprimir Boleta
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5 text-white">
      <h1 className="fw-bold mb-4">Carrito de Compras</h1>

      {errorPago && <div className="alert alert-danger">{errorPago}</div>}

      {carrito.length === 0 ? (
        <div className="p-5 text-center rounded-4 border border-secondary bg-dark">
          <p className="text-secondary fs-5 mb-3">Tu carrito está vacío.</p>
          <Link to="/productos" className="btn btn-success fw-bold">
            Explorar Catálogo
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="p-4 rounded-4 border border-secondary bg-dark">
              {carrito.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center justify-content-between py-3 border-bottom border-secondary"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "8px" }}
                    />
                    <div>
                      <h6 className="mb-1 fw-bold">{item.nombre}</h6>
                      <small className="text-info">${item.precio.toLocaleString("es-CL")} c/u</small>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary text-white"
                      onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                    >
                      -
                    </button>
                    <span className="px-2 fw-bold">{item.cantidad}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary text-white"
                      onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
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
            <div className="p-4 rounded-4 border border-secondary bg-dark">
              <h5 className="fw-bold mb-3">Resumen de Orden</h5>
              <div className="d-flex justify-content-between text-secondary mb-2">
                <span>Subtotal</span>
                <span>${totalCarrito.toLocaleString("es-CL")}</span>
              </div>
              <div className="d-flex justify-content-between text-secondary mb-3">
                <span>Despacho Chile</span>
                <span className="text-success fw-bold">GRATIS</span>
              </div>
              <hr className="border-secondary" />
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="fw-bold fs-5">Total a Pagar</span>
                <span className="fw-bold fs-4 text-info">${totalCarrito.toLocaleString("es-CL")}</span>
              </div>

              <button
                onClick={handlePagarMercadoPago}
                disabled={cargandoPago}
                className="btn btn-success w-100 py-3 fw-bold"
              >
                {cargandoPago
                  ? "Redirigiendo a Mercado Pago..."
                  : `Pagar con Mercado Pago ($${totalCarrito.toLocaleString("es-CL")})`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarritoPage;