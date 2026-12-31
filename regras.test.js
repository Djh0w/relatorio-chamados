import test from "node:test";
import assert from "node:assert/strict";
import { inspect } from "node:util";
import { 
  STATUS, 
  classificarChamado, 
  converterHoras,
  tratarChamados 
} from "./regras.js";

const casos = [
  
  { horasAberto: 48, esperado: STATUS.CRITICO },
  { horasAberto: 30, esperado: STATUS.URGENTE },
  { horasAberto: 47, esperado: STATUS.URGENTE },
  { horasAberto: 24, esperado: STATUS.URGENTE },
  { horasAberto: 23, esperado: STATUS.NORMAL },
  { horasAberto: 0, esperado: STATUS.NORMAL },
  { horasAberto: -1, esperado: STATUS.INVALIDO },
  { horasAberto: "abc", esperado: STATUS.INVALIDO },
  { horasAberto: undefined, esperado: STATUS.INVALIDO },
];

const casosConversao = [
  { entrada: "50", esperado: 50 },
  { entrada: 30, esperado: 30 },
  { entrada: "", esperado: "" },
  { entrada: "    ", esperado: "    " },
  { entrada: "abc", esperado: NaN },
  { entrada: undefined, esperado: undefined },

]

for (const { horasAberto, esperado } of casos) {
  test(`${horasAberto} horas é ${esperado}`, () => {
    assert.equal(classificarChamado({ horasAberto }), esperado);
  });
}
for (const { entrada, esperado } of casosConversao) {
  test(`converteHoras(${inspect(entrada)}) devolve ${inspect(esperado)}`, () => {
    assert.equal(converterHoras(entrada), esperado);
  });
}

test("chamado com horas em texto é classificado após o tratamento", () => {
  const [chamado] = tratarChamados([{ id: 107, horasAberto: "50" }]);
  assert.equal(classificarChamado(chamado), STATUS.CRITICO);
});