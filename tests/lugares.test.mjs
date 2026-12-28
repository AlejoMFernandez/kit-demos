import test from 'node:test';
import assert from 'node:assert/strict';
import { limpiarEvento, mapaLugares, textoLugares } from '../kit/core/eventos.js';
test('lugares: el evento conserva lugares, seña y a confirmar', () => {
  const e = limpiarEvento({ id: 'a', nombre: 'X', fecha: '2027-02-05', hora: '20:30', cupo: 30, lugares: true, sena: '15000', aConfirmar: true });
  assert.equal(e.lugares, true); assert.equal(e.sena, 15000); assert.equal(e.aConfirmar, true);
  assert.equal('lugares' in limpiarEvento({ id: 'b' }), false);
});
test('lugares: el mapa ignora canceladas y otros eventos', () => {
  const rs = [{ servicio: 'ev-a', lugares: [1, 2], estado: 'confirmada' }, { servicio: 'ev-a', lugares: [3], estado: 'cancelada' }, { servicio: 'ev-b', lugares: [4], estado: 'confirmada' }];
  assert.deepEqual(Object.keys(mapaLugares({ id: 'a' }, rs)), ['1', '2']);
  assert.equal(textoLugares([7, 8, 20]), 'Lugares 7, 8 y 20'); assert.equal(textoLugares([3]), 'Lugar 3');
});
