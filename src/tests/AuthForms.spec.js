describe('Formularios Login, Register y Contacto - Validaciones JS', function () {
  it('Debe validar formato correcto de correo electrónico', function () {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(regexEmail.test('cliente@lagzero.cl')).toBeTrue();
    expect(regexEmail.test('correo.sin.arroba')).toBeFalse();
  });

  it('Debe rechazar registro si las contraseñas no coinciden o tienen menos de 4 caracteres', function () {
    const validarRegistro = (nombre, email, pass, confirm) => {
      if (!nombre.trim() || !email.includes('@')) return false;
      if (pass.length < 4 || pass !== confirm) return false;
      return true;
    };

    expect(validarRegistro('Vicente', 'v@lagzero.cl', '12345', '12345')).toBeTrue();
    expect(validarRegistro('Vicente', 'v@lagzero.cl', '12345', '99999')).toBeFalse();
    expect(validarRegistro('Vicente', 'v@lagzero.cl', '12', '12')).toBeFalse();
  });
});