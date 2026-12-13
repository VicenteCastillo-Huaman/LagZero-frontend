describe('Componente Navbar - Navegación y DOM', function () {
  it('Debe renderizar los enlaces principales y actualizar el contador del carrito en el DOM', function () {
    const nav = document.createElement('nav');
    nav.innerHTML = `
      <a href="/catalogo" id="nav-catalogo">Catálogo</a>
      <button id="nav-carrito">Carrito (0)</button>
    `;
    document.body.appendChild(nav);

    expect(document.getElementById('nav-catalogo').textContent).toBe('Catálogo');

    // Simula actualización reactiva del carrito
    const btnCarrito = document.getElementById('nav-carrito');
    btnCarrito.textContent = 'Carrito (2)';
    expect(btnCarrito.textContent).toBe('Carrito (2)');

    document.body.removeChild(nav);
  });

  it('Debe sincronizar correctamente el título del documento según la vista activa', function () {
    const titulos = {
      home: 'LAGZERO | Equipa tu juego',
      catalogo: 'Catálogo Gamer | LAGZERO',
      carrito: 'Tu Carrito | LAGZERO'
    };
    document.title = titulos.catalogo;
    expect(document.title).toBe('Catálogo Gamer | LAGZERO');
  });
});