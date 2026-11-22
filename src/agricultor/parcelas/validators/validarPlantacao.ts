import type { CriarPlantacaoDTO, EstadoCrescimento, EstadoSaude } from '../dtos/CriarPlantacaoDTO';

export type FormularioPlantacao = Omit<Required<CriarPlantacaoDTO>, 'estadoCrescimento' | 'estadoSaude'> & {
  estadoCrescimento: EstadoCrescimento | '';
  estadoSaude: EstadoSaude | '';
};
export type ErrosPlantacao = Partial<Record<keyof FormularioPlantacao, string>>;

function dataISO(valor: string) {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor.trim());
  if (!partes || partes[3] === '0000') return undefined;
  const iso = `${partes[3]}-${partes[2]}-${partes[1]}`;
  const data = new Date(`${iso}T00:00:00Z`);
  return Number.isFinite(data.valueOf()) && data.toISOString().startsWith(`${iso}T`) ? iso : undefined;
}

export function validarPlantacao(form: FormularioPlantacao, opcoes: {
  parcelas: readonly { id: string; plantacaoId?: string }[];
  tipos: readonly { id: string }[];
  plantacaoId?: string;
}): { dto: CriarPlantacaoDTO } | { erros: ErrosPlantacao } {
  const erros: ErrosPlantacao = {};
  const parcela = opcoes.parcelas.find(item => item.id === form.parcelaId);
  const dataPlantacao = dataISO(form.dataPlantacao);
  const previsaoColheita = dataISO(form.previsaoColheita);
  const notas = form.notas.trim();

  if (!parcela) erros.parcelaId = 'Selecione uma parcela disponível.';
  else if (parcela.plantacaoId && parcela.plantacaoId !== opcoes.plantacaoId) erros.parcelaId = 'A parcela selecionada já tem uma plantação ativa.';
  if (!opcoes.tipos.some(tipo => tipo.id === form.tipoCultivoId)) erros.tipoCultivoId = 'Selecione um tipo de cultivo.';
  if (!dataPlantacao) erros.dataPlantacao = 'Introduza uma data válida (DD/MM/AAAA).';
  if (form.previsaoColheita.trim() && !previsaoColheita) erros.previsaoColheita = 'Introduza uma data válida (DD/MM/AAAA).';
  else if (previsaoColheita && dataPlantacao && previsaoColheita < dataPlantacao) erros.previsaoColheita = 'A colheita deve ser na data da plantação ou depois.';
  if (!form.estadoCrescimento) erros.estadoCrescimento = 'Selecione o estado de crescimento.';
  if (!form.estadoSaude) erros.estadoSaude = 'Selecione o estado de saúde.';

  if (Object.keys(erros).length || !dataPlantacao || !form.estadoCrescimento || !form.estadoSaude) return { erros };
  return { dto: {
    parcelaId: form.parcelaId,
    tipoCultivoId: form.tipoCultivoId,
    dataPlantacao,
    estadoCrescimento: form.estadoCrescimento,
    estadoSaude: form.estadoSaude,
    ...(previsaoColheita && { previsaoColheita }),
    ...(notas && { notas }),
  } };
}
