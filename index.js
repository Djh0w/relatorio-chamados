import { chamados } from "./dados.js";
import { tratarChamados, filtrarChamadosPorStatus, STATUS } from "./regras.js";
import { mostrarRelatorio, mostrarInvalidos } from "./relatorio.js";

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

