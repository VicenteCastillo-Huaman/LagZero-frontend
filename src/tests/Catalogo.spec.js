describe('Vista Catalogo y Categorias - Filtrado', function () {
  const catalogoMock = [
    { id: 1, nombre: 'PlayStation 5 Slim 1TB', marca: 'Sony', categoriaNombre: 'Consolas', oferta: false },
    { id: 2, nombre: 'Xbox Series X 1TB', marca: 'Microsoft', categoriaNombre: 'Consolas', oferta: true },
    { id: 5, nombre: 'Teclado HyperX Alloy', marca: 'HyperX', categoriaNombre: 'Periféricos', oferta: true },
    { id: 10, nombre: 'Silla Cougar Armor One', marca: 'Cougar', categoriaNombre: 'Sillas Gamer', oferta: false }
  ];

  it('Debe filtrar productos por término de búsqueda (nombre o marca)', function () {
    const query = 'hyperx';
    const resultados = catalogoMock.filter(
      (p) => p.nombre.toLowerCase().includes(query) || p.marca.toLowerCase().includes(query)
    );
    expect(resultados.length).toBe(1);
    expect(resultados[0].id).toBe(5);
  });

  it('Debe filtrar productos por categoría y por estado de oferta', function () {
    const consolas = catalogoMock.filter((p) => p.categoriaNombre === 'Consolas');
    const ofertas = catalogoMock.filter((p) => p.oferta === true);

    expect(consolas.length).toBe(2);
    expect(ofertas.length).toBe(2);
  });
});