// Limites em horas. A partir do valor exato, já muda de status.
const HORAS_CRITICO = 48;
const HORAS_URGENTE = 24;

//Status possíveis de um chamado
const STATUS = {
  CRITICO: "Crítico",
  URGENTE: "Urgente",
  NORMAL: "Normal",
  INVALIDO: "Inválido",
};

// Regras
function motivoInvalido(horas) {
  // undefined vem primeiro: ele também não é número e receberia o motivo errado.
  if (horas === undefined) return "Horas não informadas";
  if (!Number.isFinite(horas)) return "Horas não são um número";
  if (horas < 0) return "Horas negativas";
  return null;
}

//Classifica o chamado de acordo com as regras definidas
function classificarChamado({ horasAberto }) {
  // Valida antes: sem isso, "abc" cairia em Normal sem nenhum erro.
  if (motivoInvalido(horasAberto) !== null) return STATUS.INVALIDO;
  if (horasAberto >= HORAS_CRITICO) return STATUS.CRITICO;
  if (horasAberto >= HORAS_URGENTE) return STATUS.URGENTE;
  return STATUS.NORMAL;
}

// Formulários podem enviar números como texto ("50").
// Texto vazio não é convertido, porque Number("") vira 0 e pareceria válido.
function converterHoras(horas) {
  if (typeof horas === "string" && horas.trim() !== "") return Number(horas);
  return horas;
}

function filtrarChamadosPorStatus(chamados, status) {
  return chamados.filter((chamado) => classificarChamado(chamado) === status);
}

// Mostra o relatorio de chamados, mostrando apenas os dados relevantes
function mostrarRelatorio(titulo, lista) {
  console.log(`=== ${titulo} ===`);

  for (const { id, cliente, horasAberto } of lista) {
    console.log(`#${id} - ${cliente}: ${horasAberto}h`);
  }

  console.log(`Total: ${lista.length}`);
}

//Mostra relatorio de invalidos, mostrando o motivo da invalidez
function mostrarInvalidos(titulo, lista) {
  console.log(`=== ${titulo} ===`);
  for (const { id, cliente, horasAberto } of lista) {
    console.log(`#${id} - ${cliente}: ${motivoInvalido(horasAberto)}`);
  }

  console.log(`Total: ${lista.length}`);
}

// Dados
const chamados = [
  { id: 101, cliente: "Ana", horasAberto: 50 },
  { id: 102, cliente: "Bruno", horasAberto: 10 },
  { id: 103, cliente: "Carol", horasAberto: 48 },
  { id: 104, cliente: "David", horasAberto: 30 },
  { id: 105, cliente: "Eva", horasAberto: "abc" },
  { id: 106, cliente: "Fábio", horasAberto: -5 },
  { id: 107, cliente: "Gabi", horasAberto: "50" },
  { id: 108, cliente: "Hugo"}
];

//Conversão de horas para número, caso seja string
function tratarChamados(chamados) {
  return chamados.map((chamado) => ({
    ...chamado,
    horasAberto: converterHoras(chamado.horasAberto),
  }))
}

// Execução
// Converte uma vez só e reaproveita nos quatro filtros.
const chamadosTratados = tratarChamados(chamados); 

const chamadosCriticos = filtrarChamadosPorStatus(chamadosTratados, STATUS.CRITICO);
const chamadosUrgentes = filtrarChamadosPorStatus(chamadosTratados, STATUS.URGENTE);
const chamadosNormais = filtrarChamadosPorStatus(chamadosTratados, STATUS.NORMAL);
const chamadosInvalidos = filtrarChamadosPorStatus(chamadosTratados, STATUS.INVALIDO);
  
mostrarRelatorio("CHAMADOS CRÍTICOS", chamadosCriticos);
mostrarRelatorio("CHAMADOS URGENTES", chamadosUrgentes);
mostrarRelatorio("CHAMADOS NORMAIS", chamadosNormais);
mostrarInvalidos("CHAMADOS INVÁLIDOS", chamadosInvalidos);

