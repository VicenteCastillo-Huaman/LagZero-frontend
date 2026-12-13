describe('Vista Carrito - Gestión de Compras', function () {
  it('Debe incrementar cantidad si el producto ya existe en el carrito', function () {
    let carrito = [{ id: 1, nombre: 'PS5 Slim', precio: 549990, cantidad: 1 }];
    const productoAgregar = { id: 1, nombre: 'PS5 Slim', precio: 549990 };

    carrito = carrito.map((item) =>
      item.id === productoAgregar.id ? { ...item, cantidad: item.cantidad + 1 } : item
    );

    expect(carrito.length).toBe(1);
    expect(carrito[0].cantidad).toBe(2);
  });

  it('Debe calcular el monto total de la boleta correctamente', function () {
    const carrito = [
      { id: 1, precio: 549990, cantidad: 1 },
      { id: 5, precio: 79990, cantidad: 2 }
    ];
    const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    expect(total).toBe(709970);
  });
});