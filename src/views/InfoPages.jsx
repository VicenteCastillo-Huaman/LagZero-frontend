import { useState } from 'react';

export function Blog() {
  const [articuloActivo, setArticuloActivo] = useState(null);

  const articulos = [
    {
      id: 1,
      categoria: 'GUÍA HARDWARE',
      badge: 'bg-info text-dark',
      fecha: '10 Dic 2026 · 5 min lectura',
      titulo: 'Switches Mecánicos: ¿Rojo, Café o Azul para eSports?',
      resumen:
        'Analizamos la fuerza de actuación, el recorrido y la respuesta táctil ideal para shooters competitivos y MOBAs.',
      detalle:
        'Para shooters tácticos como Valorant o CS2, los switches lineales rojos (45g de fuerza y 2.0mm de actuación) permiten pulsaciones rápidas y sin resistencia intermedia. Si alternas entre gaming y programación, los switches táctiles café ofrecen feedback físico sin el ruido excesivo de los azules.'
    },
    {
      id: 2,
      categoria: 'RENDIMIENTO',
      badge: 'bg-success text-dark',
      fecha: '06 Dic 2026 · 4 min lectura',
      titulo: 'Cómo configurar tu monitor a 180Hz/240Hz sin tearing ni input lag',
      resumen:
        'Pasos clave en Windows y panel de GPU para activar FreeSync/G-Sync y aprovechar cada frame en tu estación.',
      detalle:
        'Conecta siempre por DisplayPort 1.4, activa la tasa máxima en Configuración Avanzada de Pantalla de Windows, habilita G-Sync/FreeSync en el panel de tu tarjeta gráfica y limita tus FPS 3 cuadros por debajo del refresco máximo del monitor para mantener la latencia en el mínimo absoluto.'
    },
    {
      id: 3,
      categoria: 'PERIFÉRICOS PRO',
      badge: 'bg-warning text-dark',
      fecha: '01 Dic 2026 · 6 min lectura',
      titulo: 'Polling Rate 1000Hz vs 4000Hz: ¿Vale la pena el salto?',
      resumen:
        'Ponemos a prueba sensores inalámbricos de última generación y su impacto real en tracking y batería.',
      detalle:
        'A 4000Hz el mouse reporta su posición cada 0.25ms en lugar de 1ms. La diferencia se nota especialmente en monitores de 240Hz o superiores durante micro-ajustes rápidos, aunque reduce la autonomía inalámbrica en un 40%.'
    },
    {
      id: 4,
      categoria: 'ERGONOMÍA',
      badge: 'bg-info text-dark',
      fecha: '24 Nov 2026 · 4 min lectura',
      titulo: 'Altura de escritorio, silla y monitor: evita fatiga en sesiones largas',
      resumen:
        'Ajustes simples de postura que mejoran tu consistencia de aim y cuidan tu espalda.',
      detalle:
        'Mantén tus codos en ángulo de 90° apoyados en los reposabrazos al mismo nivel del escritorio y el borde superior del monitor a la altura de tus ojos a una distancia de un brazo.'
    }
  ];

  return (
    <section className="container my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <span className="badge bg-info text-dark fw-bold mb-2">COMUNIDAD & GUÍAS</span>
          <h2 className="fw-bold text-white m-0">📰 Blog Gamer LagZero</h2>
        </div>
        <p className="text-secondary m-0">Análisis técnicos, benchmarks y consejos para optimizar tu setup.</p>
      </div>

      <div className="row g-4">
        {articulos.map((art) => (
          <article className="col-md-6" key={art.id}>
            <div className="card-lz p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className={`badge ${art.badge} fw-bold`}>{art.categoria}</span>
                  <small className="text-secondary">{art.fecha}</small>
                </div>
                <h4 className="fw-bold text-white mt-2">{art.titulo}</h4>
                <p className="text-secondary">{art.resumen}</p>
                {articuloActivo === art.id && (
                  <div className="p-3 rounded-3 mt-3 border border-info" style={{ backgroundColor: '#0f141c' }}>
                    <p className="small text-light m-0">{art.detalle}</p>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <button
                  className="btn btn-outline-info btn-sm"
                  onClick={() => setArticuloActivo(articuloActivo === art.id ? null : art.id)}
                >
                  {articuloActivo === art.id ? 'Ocultar análisis' : 'Leer guía completa →'}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Nosotros() {
  const pilares = [
    {
      icono: 'bi-cpu-fill',
      color: 'text-info',
      titulo: 'Hardware Seleccionado',
      desc: 'Probamos cada teclado, mouse, monitor y consola bajo estándares competitivos antes de sumarlo al catálogo.'
    },
    {
      icono: 'bi-lightning-charge-fill',
      color: 'text-success',
      titulo: 'Despacho Express en Chile',
      desc: 'Embalaje reforzado anti-impactos y seguimiento en tiempo real desde nuestra bodega en Santiago a todo el país.'
    },
    {
      icono: 'bi-shield-check',
      color: 'text-warning',
      titulo: 'Garantía Oficial 100%',
      desc: 'Todos nuestros productos cuentan con respaldo directo de marca y soporte técnico especializado post-venta.'
    },
    {
      icono: 'bi-headset',
      color: 'text-info',
      titulo: 'Asesoría de Setup',
      desc: 'Te ayudamos a elegir periféricos compatibles con tu estilo de juego, agarre de mouse y presupuesto.'
    }
  ];

    const equipo = [
    {
      nombre: 'Vicente Castillo',
      rol: 'Co-Fundador & Hardware Lead',
      especialidad: 'Periféricos competitivos y optimización de baja latencia.'
    },
    {
      nombre: 'Vicente Gajardo',
      rol: 'Director de Operaciones & Logística',
      especialidad: 'Gestión de inventario crítico y despachos nacionales.'
    },
    {
      nombre: 'Mauro García',
      rol: 'Especialista eSports & Comunidad',
      especialidad: 'Torneos locales, reviews y alianzas con creadores.'
    }
  ];

  return (
    <div className="container my-4">
      {/* Hero Institucional */}
      <section
        className="p-4 p-md-5 mb-5 rounded-4 border border-info shadow-lg"
        style={{ background: 'linear-gradient(135deg, #0b0f14 0%, #102a38 100%)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="badge bg-info text-dark fw-bold mb-2">NUESTRA HISTORIA</span>
            <h1 className="display-5 fw-bold text-white">
              Sobre <span className="text-lz-accent">LAGZERO</span>
            </h1>
            <p className="lead text-light opacity-75 mt-3">
              Nacimos en Santiago con una obsesión clara: eliminar la latencia entre tu habilidad y el juego. Seleccionamos hardware probado por jugadores competitivos para que cada clic, cada frame y cada partida cuenten.
            </p>
            <p className="text-secondary mb-0">
              Lo que empezó como un taller de armado y calibración de setups para equipos universitarios hoy equipa a miles de gamers en todo Chile con periféricos pro-grade, sillas ergonómicas y consolas de última generación.
            </p>
          </div>
          <div className="col-lg-4 text-center">
            <img
              src="/imagenes/LagZero.jpeg"
              alt="Identidad LagZero"
              className="img-fluid rounded-4 border border-info shadow"
              style={{ maxHeight: '230px' }}
            />
          </div>
        </div>
      </section>

      {/* Métricas de Impacto */}
      <section className="row g-3 mb-5 text-center">
        <div className="col-6 col-md-3">
          <div className="card-lz p-4 h-100">
            <h2 className="fw-bold text-info mb-1">+4.500</h2>
            <p className="small text-secondary m-0">Gamers Equipados</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card-lz p-4 h-100">
            <h2 className="fw-bold text-success mb-1">24-48h</h2>
            <p className="small text-secondary m-0">Despacho Región Metropolitana</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card-lz p-4 h-100">
            <h2 className="fw-bold text-info mb-1">99.4%</h2>
            <p className="small text-secondary m-0">Clientes Satisfechos</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card-lz p-4 h-100">
            <h2 className="fw-bold text-warning mb-1">100%</h2>
            <p className="small text-secondary m-0">Garantía Oficial de Marca</p>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card-lz p-4 h-100 border-info">
            <h3 className="fw-bold text-white mb-3">
              <i className="bi bi-crosshair text-info me-2"></i>Nuestra Misión
            </h3>
            <p className="text-light opacity-75 mb-0">
              Democratizar el acceso a equipamiento gamer de alto rendimiento en Chile, entregando asesoría honesta, precios competitivos y stock real sin tiempos de espera eternos.
            </p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card-lz p-4 h-100 border-success">
            <h3 className="fw-bold text-white mb-3">
              <i className="bi bi-trophy-fill text-success me-2"></i>Nuestra Visión
            </h3>
            <p className="text-light opacity-75 mb-0">
              Convertirnos en el referente técnico y comunitario número uno del gaming competitivo en Latinoamérica, impulsando tanto a jugadores casuales como a la escena eSports emergente.
            </p>
          </div>
        </div>
      </section>

      {/* Pilares LagZero */}
      <section className="mb-5">
        <h3 className="fw-bold text-white mb-4">¿Por qué elegir LagZero?</h3>
        <div className="row g-4">
          {pilares.map((item, idx) => (
            <div className="col-sm-6 col-lg-3" key={idx}>
              <div className="card-lz p-4 h-100">
                <i className={`bi ${item.icono} ${item.color} fs-1 mb-3 d-block`}></i>
                <h5 className="fw-bold text-white">{item.titulo}</h5>
                <p className="small text-secondary m-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipo Fundador */}
      <section className="card-lz p-4 p-md-5">
        <h3 className="fw-bold text-white mb-1">El Equipo detrás de LagZero</h3>
        <p className="text-secondary mb-4">Gamers, técnicos y especialistas dedicados a mejorar tu experiencia.</p>
        <div className="row g-4">
          {equipo.map((miembro, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="p-3 rounded-3 border border-secondary h-100" style={{ backgroundColor: '#0f141c' }}>
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-dark"
                    style={{ width: '46px', height: '46px', background: 'linear-gradient(135deg, #00e5ff, #00e676)' }}
                  >
                    {miembro.nombre.charAt(0)}
                  </div>
                  <div>
                    <h6 className="fw-bold text-white m-0">{miembro.nombre}</h6>
                    <small className="text-info">{miembro.rol}</small>
                  </div>
                </div>
                <p className="small text-secondary m-0">{miembro.especialidad}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function Contacto() {
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', asunto: 'Asesoría de Compra', mensaje: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.nombre.trim().length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.mensaje.trim().length < 10) {
      setError('Completa todos los campos correctamente (correo válido y mensaje mínimo de 10 caracteres).');
      return;
    }
    setError('');
    setEnviado(true);
    setForm({ nombre: '', email: '', asunto: 'Asesoría de Compra', mensaje: '' });
  };

  return (
    <section className="container my-4">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-5">
          <div className="card-lz p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <span className="badge bg-success text-dark fw-bold mb-2">SOPORTE DIRECTO</span>
              <h2 className="fw-bold text-white mb-3">Hablemos de tu Setup</h2>
              <p className="text-secondary">
                ¿Tienes dudas sobre compatibilidad de hardware, estado de tu despacho o garantías? Nuestro equipo técnico responde en menos de 2 horas hábiles.
              </p>

              <ul className="list-unstyled mt-4 d-flex flex-column gap-3">
                <li className="d-flex align-items-center gap-3">
                  <i className="bi bi-geo-alt-fill text-info fs-4"></i>
                  <div>
                    <strong className="text-white d-block">Showroom & Bodega Central</strong>
                    <span className="small text-secondary">Av. Vicuña Mackenna 4917, San Joaquín, Santiago</span>
                  </div>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <i className="bi bi-envelope-fill text-success fs-4"></i>
                  <div>
                    <strong className="text-white d-block">Correo Soporte</strong>
                    <span className="small text-secondary">soporte@lagzero.cl</span>
                  </div>
                </li>
                <li className="d-flex align-items-center gap-3">
                  <i className="bi bi-clock-fill text-warning fs-4"></i>
                  <div>
                    <strong className="text-white d-block">Horario de Atención</strong>
                    <span className="small text-secondary">Lunes a Viernes 09:30 – 19:00 hrs · Sábados 10:00 – 14:00 hrs</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-3 border border-secondary mt-4" style={{ backgroundColor: '#0f141c' }}>
              <small className="text-info fw-bold d-block">Canal Discord Oficial</small>
              <small className="text-secondary">Únete a +2.000 jugadores para soporte en vivo y sorteos semanales.</small>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card-lz p-4 h-100">
            <h3 className="fw-bold text-white mb-3">Envíanos un Mensaje</h3>
            {enviado && (
              <div className="alert alert-success">
                ¡Mensaje enviado con éxito! Un especialista de LagZero te responderá a la brevedad.
              </div>
            )}
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit} noValidate autoComplete="off">
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="cNombre" className="form-label">Nombre Completo</label>
                  <input
                    id="cNombre"
                    className="form-control input-lz"
                    placeholder="Ej: Bastián Morales"
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="cEmail" className="form-label">Correo Electrónico</label>
                  <input
                    id="cEmail"
                    type="email"
                    className="form-control input-lz"
                    placeholder="jugador@lagzero.cl"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="cAsunto" className="form-label">Motivo de Consulta</label>
                  <select
                    id="cAsunto"
                    className="form-select input-lz"
                    value={form.asunto}
                    onChange={(e) => setForm({ ...form, asunto: e.target.value })}
                  >
                    <option>Asesoría de Compra / Setup</option>
                    <option>Seguimiento de Pedido</option>
                    <option>Garantía o Servicio Técnico</option>
                    <option>Cotización Empresas / Torneos eSports</option>
                  </select>
                </div>
                <div className="col-12">
                  <label htmlFor="cMsg" className="form-label">Mensaje</label>
                  <textarea
                    id="cMsg"
                    rows="4"
                    className="form-control input-lz"
                    placeholder="Cuéntanos qué periféricos buscas o en qué podemos ayudarte..."
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-lz w-100 py-2">
                    Enviar Consulta a Soporte
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}