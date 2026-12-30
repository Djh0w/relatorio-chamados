import test from "node:test";
import assert from "node:assert/strict";
import { STATUS, classificarChamado } from "./regras.js";

const casos = [
  { horasAberto: 48, esperado: STATUS.CRITICO },
  { horasAberto: 47, esperado: STATUS.URGENTE },
  { horasAberto: 24, esperado: STATUS.URGENTE },
  { horasAberto: 23, esperado: STATUS.NORMAL },
  { horasAberto: 0, esperado: STATUS.NORMAL },
  { horasAberto: -1, esperado: STATUS.INVALIDO },
  { horasAberto: "abc", esperado: STATUS.INVALIDO },
  { horasAberto: undefined, esperado: STATUS.INVALIDO },
];

for (const { horasAberto, esperado } of casos) {
  test(`${horasAberto} horas é ${esperado}`, () => {
    assert.equal(classificarChamado({ horasAberto }), esperado);
  });
}