import { normalizarPesquisa } from '../../agricultor/parcelas/validators/normalizarPesquisa';
import type { CampoAdmin, EmpresaAdmin, UtilizadorAdmin } from '../constants/demonstracao';
import type { FiltrosCampos, FiltrosEmpresas, FiltrosUtilizadores } from '../types/DadosAdministrador';

// Funções puras: as listas são calculadas durante a renderização, sem useEffect nem pedidos.
const contem = (texto: string, termo: string) => !termo || normalizarPesquisa(texto).includes(termo);

export function filtrarEmpresas(lista: readonly EmpresaAdmin[], pesquisa: string, filtros: FiltrosEmpresas) {
  const termo = normalizarPesquisa(pesquisa);
  const nif = termo.replace(/\s/g, '');
  return lista.filter(e => (!filtros.localidade || e.localidade === filtros.localidade)
    && (contem(e.nome, termo) || (!!nif && e.nif.replace(/\s/g, '').includes(nif))));
}

export function filtrarCampos(lista: readonly CampoAdmin[], pesquisa: string, filtros: FiltrosCampos) {
  const termo = normalizarPesquisa(pesquisa);
  return lista.filter(c => (!filtros.empresaId || c.empresaId === filtros.empresaId) && contem(`${c.nome} ${c.localidade}`, termo));
}

export function filtrarUtilizadores(lista: readonly UtilizadorAdmin[], pesquisa: string, filtros: FiltrosUtilizadores) {
  const termo = normalizarPesquisa(pesquisa);
  return lista.filter(u => (!filtros.empresaId || u.empresaId === filtros.empresaId)
    && (!filtros.tipo || u.tipo === filtros.tipo) && contem(`${u.nome} ${u.email}`, termo));
}
