// Limites em horas. A partir do valor exato, já muda de status.
const HORAS_CRITICO = 48;
const HORAS_URGENTE = 24;

//Status possíveis de um chamado
export const STATUS = {
  CRITICO: "Crítico",
  URGENTE: "Urgente",
  NORMAL: "Normal",
  INVALIDO: "Inválido",
};

// Regras
export function motivoInvalido(horas) {
  // undefined vem primeiro, senão cairia em "Horas não são um número".
  if (horas === undefined) return "Horas não informadas";
  if (!Number.isFinite(horas)) return "Horas não são um número";
  if (horas < 0) return "Horas negativas";
  return null;
}

//Classifica o chamado de acordo com as regras definidas
export function classificarChamado({ horasAberto }) {
  // Valida antes: sem isso, "abc" cairia em Normal sem nenhum erro.
  if (motivoInvalido(horasAberto) !== null) return STATUS.INVALIDO;
  if (horasAberto >= HORAS_CRITICO) return STATUS.CRITICO;
  if (horasAberto >= HORAS_URGENTE) return STATUS.URGENTE;
  return STATUS.NORMAL;
}

// Formulários podem enviar números como texto ("50").
// Texto vazio não é convertido, porque Number("") vira 0 e pareceria válido.
export function converterHoras(horas) {
  if (typeof horas === "string" && horas.trim() !== "") return Number(horas);
  return horas;
}

export function filtrarChamadosPorStatus(chamados, status) {
  return chamados.filter((chamado) => classificarChamado(chamado) === status);
}

//Conversão de horas para número, caso seja string
export function tratarChamados(chamados) {
  return chamados.map((chamado) => ({
    ...chamado,
    horasAberto: converterHoras(chamado.horasAberto),
  }))
}
