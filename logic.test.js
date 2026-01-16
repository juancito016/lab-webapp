const { determinarEstado } = require('./logic');

describe('Pruebas de Lógica de Evaluación', () => {
  test('Debe aprobar con nota superior a 70', () => {
    expect(determinarEstado(80)).toBe("APROBADO");
    expect(determinarEstado(70)).toBe("APROBADO"); // Límite inferior
  });

  test('Debe reprobar con nota inferior a 70', () => {
    expect(determinarEstado(50)).toBe("REPROBADO");
    expect(determinarEstado(69.9)).toBe("REPROBADO"); // Decimales
  });

  test('Debe detectar notas inválidas (fuera de rango)', () => {
    expect(determinarEstado(150)).toBe("ERROR: Nota inválida");
    expect(determinarEstado(-1)).toBe("ERROR: Nota inválida");
  });

  test('Debe manejar entradas no numéricas', () => {
    // parseFloat("texto") da NaN; NaN es tipo 'number' en JS
    expect(determinarEstado(NaN)).toBe("REPROBADO");
  });
});
