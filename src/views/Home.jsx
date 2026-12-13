import ProductCard from '../components/ProductCard.jsx';

export default function Home({ productos, agregarAlCarrito, setVista, onVerDetalle }) {
  const destacados = productos.slice(0, 4);

  return (
    <div className="container my-4">
      <section
        className="p-4 p-md-5 mb-5 rounded-4 border border-info shadow-lg"
        style={{ background: 'linear-gradient(135deg, #0b0f14 0%, #102a38 100%)' }}
      >
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge bg-info text-dark fw-bold mb-2">TEMPORADA COMPETITIVA 2026</span>
            <h1 className="display-5 fw-bold text-white">
              Domina cada partida con <span className="text-lz-accent">LAGZERO</span>
            </h1>
            <p className="lead text-light opacity-75 my-3">
              Periféricos pro-grade, consolas de última generación y hardware de baja latencia. Equipa tu setup con envío rápido a todo Chile.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <button className="btn btn-lz btn-lg px-4" onClick={() => setVista('catalogo')}>
                Ver Catálogo Completo
              </button>
              <button className="btn btn-outline-info btn-lg px-4" onClick={() => setVista('ofertas')}>
                Ofertas Flash
              </button>
            </div>
          </div>
          <div className="col-lg-5 text-center">
            <img
              src="/imagenes/LagZero.jpeg"
              alt="LagZero Equipa tu juego"
              className="img-fluid rounded-4 border border-info shadow"
              style={{ maxHeight: '260px' }}
            />
          </div>
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="fw-bold m-0">
            <i className="bi bi-lightning-charge-fill text-info me-2"></i>Equipamiento Destacado
          </h2>
          <button className="btn btn-outline-info btn-sm" onClick={() => setVista('catalogo')}>
            Ver todos →
          </button>
        </div>

        <div className="row g-4">
          {destacados.map((prod) => (
            <ProductCard
              key={prod.id}
              prod={prod}
              agregarAlCarrito={agregarAlCarrito}
              onVerDetalle={onVerDetalle}
            />
          ))}
        </div>
      </section>

<section className="card-lz p-4 p-md-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-5">
            <span className="badge bg-success text-dark fw-bold mb-2">SHOWCASE GAMER 2026</span>
            <h3 className="fw-bold text-white">Setup Competitivo & Periféricos RGB en Acción</h3>
            <p className="text-secondary mt-2">
              Observa cómo luce una estación calibrada con iluminación sincronizada, respuesta mecánica de 1ms y ergonomía diseñada para torneos. Todo el equipamiento disponible en nuestro catálogo oficial.
            </p>
            <div className="d-flex gap-2 flex-wrap mt-3">
              <button className="btn btn-lz" onClick={() => setVista('catalogo')}>
                Explorar Periféricos
              </button>
              <button className="btn btn-outline-info" onClick={() => setVista('blog')}>
                Ver Guías en el Blog
              </button>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="ratio ratio-16x9 rounded-4 overflow-hidden border border-info shadow">
            <video
                controls
                muted
                loop
                playsInline
                preload="metadata"
                poster="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80"
                className="w-100 h-100"
                style={{ objectFit: 'cover', backgroundColor: '#070a0e' }}
              >
                <source
                  src="https://videos.pexels.com/video-files/3163534/3163534-uhd_2560_1440_30fps.mp4"
                  type="video/mp4"
                />
                <source
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                  type="video/mp4"
                />
                Tu navegador no soporta la reproducción de video HTML5.
              </video>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}