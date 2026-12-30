import { motivoInvalido } from "./regras.js";

// Mostra o relatorio de chamados, mostrando apenas os dados relevantes
export function mostrarRelatorio(titulo, lista) {
  console.log(`=== ${titulo} ===`);

  for (const { id, cliente, horasAberto } of lista) {
    console.log(`#${id} - ${cliente}: ${horasAberto}h`);
  }

  console.log(`Total: ${lista.length}`);
}

//Mostra relatorio de invalidos, mostrando o motivo da invalidez
export function mostrarInvalidos(titulo, lista) {
  console.log(`=== ${titulo} ===`);
  for (const { id, cliente, horasAberto } of lista) {
    console.log(`#${id} - ${cliente}: ${motivoInvalido(horasAberto)}`);
  }

  console.log(`Total: ${lista.length}`);
}