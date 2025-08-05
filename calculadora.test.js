const { somar, subtrair, multiplicar, dividir } = require('./calculadora');

test('deve somar dois números corretamente', () => {
  expect(somar(5, 3)).toBe(8);
});

test('deve subtrair dois números corretamente', () => {
  expect(subtrair(10, 4)).toBe(6);
});

test('deve multiplicar dois números corretamente', () => {
  expect(multiplicar(4, 3)).toBe(12);
});

test('deve dividir dois números corretamente', () => {
  expect(dividir(9, 3)).toBe(3);
});

test('deve lançar erro ao dividir por zero', () => {
  expect(() => dividir(10, 0)).toThrow('Divisor não pode ser zero');
});

test('deve somar números negativos corretamente', () => {
  expect(somar(-5, -3)).toBe(-8);
});

test('deve multiplicar número positivo por negativo', () => {
  expect(multiplicar(-4, 2)).toBe(-8);
});

test('deve retornar NaN ao somar null e número', () => {
  expect(somar(null, 5)).toBeNaN();
});

test('deve retornar NaN ao somar undefined e número', () => {
  expect(somar(undefined, 5)).toBeNaN();
});
