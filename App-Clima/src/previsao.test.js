import test from 'node:test';
import assert from 'node:assert/strict';
import { resumirDias } from './previsao.js';

const agora = Date.UTC(2026, 0, 21, 15);
const lista = Array.from({ length: 40 }, (_, i) => {
  const dt = agora / 1000 + i * 3 * 3600;
  const hora = new Date((dt - 3 * 3600) * 1000).getUTCHours();
  return { dt, main: { temp_min: 20 + hora / 3, temp_max: 21 + hora / 3 }, weather: [{ icon: `h${hora}`, description: 'teste' }] };
});

test('resume cinco dias, começando por amanhã', () => {
  const dias = resumirDias(lista, -3 * 3600, agora);
  assert.deepEqual(dias.map((dia) => dia.data), ['2026-01-22', '2026-01-23', '2026-01-24', '2026-01-25', '2026-01-26']);
  assert.equal(dias[0].nome, 'qui');
});

test('usa a menor mínima, a maior máxima e o ícone do meio-dia', () => {
  const [dia] = resumirDias(lista, -3 * 3600, agora);
  assert.equal(dia.min, 20);
  assert.equal(dia.max, 28);
  assert.equal(dia.icone, 'h12');
});

test('separa os dias pelo fuso da cidade', () => {
  const [dia] = resumirDias(lista, 9 * 3600, agora);
  assert.equal(dia.data, '2026-01-23');
});
