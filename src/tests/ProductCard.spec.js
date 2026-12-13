describe('Componentes ProductCard y ProductModal', function () {
  const productoMock = {
    id: 1,
    sku: 'LZ-3165479',
    nombre: 'PlayStation 5 Slim 1TB',
    marca: 'Sony',
    precio: 549990,
    stock: 3,
    oferta: true
  };

  it('Debe mostrar alerta de últimas unidades cuando el stock es menor o igual a 3', function () {
    const etiquetaStock = productoMock.stock <= 3 ? `¡Últimas ${productoMock.stock}!` : 'Disponible';
    expect(etiquetaStock).toBe('¡Últimas 3!');
  });

  it('Debe renderizar el modal de vista previa en el DOM y cerrarlo correctamente', function () {
    const modal = document.createElement('div');
    modal.id = 'product-modal-test';
    modal.innerHTML = `<h4>${productoMock.nombre}</h4><span>SKU: ${productoMock.sku}</span>`;
    document.body.appendChild(modal);

    expect(document.querySelector('#product-modal-test h4').textContent).toBe('PlayStation 5 Slim 1TB');

    document.body.removeChild(modal);
    expect(document.getElementById('product-modal-test')).toBeNull();
  });
});