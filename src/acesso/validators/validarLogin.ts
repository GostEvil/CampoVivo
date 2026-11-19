import type { LoginDTO } from '../dtos/LoginDTO';
import type { ErrosFormulario } from '../types/ErrosFormulario';
import { validarRecuperacao } from './validarRecuperacao';

export function validarLogin(dto: LoginDTO): ErrosFormulario<LoginDTO> {
  return { ...validarRecuperacao(dto), ...(!dto.palavraPasse.trim() ? { palavraPasse: 'Indique a palavra-passe.' } : {}) };
}
