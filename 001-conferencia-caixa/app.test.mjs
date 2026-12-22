import test from 'node:test';
import assert from 'node:assert/strict';
import { conferir } from './app.mjs';

const entrada = { id: 'A', tipo: 'entrada', centavos: 4500 };
const saida = { id: 'B', tipo: 'saida', centavos: 1290 };

test('fecha o lote misto', () =>// (() => ...)forma curta de escrever uma função sem nome executada pelo runner
  assert.deepEqual(conferir([entrada, saida]), { movimentos: 2, saldoCentavos: 3210 })
);
test('aceita lote vazio', () => assert.equal(conferir([]).saldoCentavos, 0));
test('aceita saldo negativo', () => assert.equal(conferir([saida]).saldoCentavos, -1290));
test('rejeita duplicata com espaços', () =>
  assert.throws(() => conferir([entrada, { ...saida, id: ' A ' }]), /repetido/)
);
test('rejeita fração de centavo', () =>
  assert.throws(() => conferir([{ ...entrada, centavos: 1.5 }]), /Valor/)
);
test('rejeita tipo desconhecido', () =>
  assert.throws(() => conferir([{ ...entrada, tipo: 'ajuste' }]), /Tipo/)
);
test('detecta transbordamento', () =>
  assert.throws(
    () => conferir([{ ...entrada, centavos: Number.MAX_SAFE_INTEGER }, { ...entrada, id: 'C' }]),
    /limite/
  )
);
