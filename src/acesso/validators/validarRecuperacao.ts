import type { RecuperarSenhaDTO } from '../dtos/RecuperarSenhaDTO';
import type { ErrosFormulario } from '../types/ErrosFormulario';
import { emailValido } from './emailValido';

export function validarRecuperacao(dto: RecuperarSenhaDTO): ErrosFormulario<RecuperarSenhaDTO> {
  return emailValido(dto.email) ? {} : { email: 'Indique um email válido.' };
}
