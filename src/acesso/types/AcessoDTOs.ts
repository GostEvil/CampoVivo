import type { DadosPessoaisDTO } from '../dtos/DadosPessoaisDTO';
import type { EmpresaDTO } from '../dtos/EmpresaDTO';
import type { LoginDTO } from '../dtos/LoginDTO';
import type { RecuperarSenhaDTO } from '../dtos/RecuperarSenhaDTO';

export type AcessoDTOs = {
  login: LoginDTO;
  recuperacao: RecuperarSenhaDTO;
  dadosPessoais: DadosPessoaisDTO;
  empresa: EmpresaDTO;
};
