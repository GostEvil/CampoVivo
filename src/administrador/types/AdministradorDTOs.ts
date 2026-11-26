import type { FiltrarDTO } from '../dtos/FiltrarDTO';
import type { PesquisarDTO } from '../dtos/PesquisarDTO';
import type { SelecionarCampoDTO } from '../dtos/SelecionarCampoDTO';
import type { SelecionarEmpresaDTO } from '../dtos/SelecionarEmpresaDTO';
import type { SelecionarParcelaDTO } from '../dtos/SelecionarParcelaDTO';
import type { SelecionarUtilizadorDTO } from '../dtos/SelecionarUtilizadorDTO';

export type AdministradorDTOs = {
  pesquisa: PesquisarDTO;
  filtro: FiltrarDTO;
  selecaoEmpresa: SelecionarEmpresaDTO;
  selecaoCampo: SelecionarCampoDTO;
  selecaoParcela: SelecionarParcelaDTO;
  selecaoUtilizador: SelecionarUtilizadorDTO;
};
