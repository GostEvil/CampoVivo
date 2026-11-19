import type { DadosPessoaisDTO } from '../dtos/DadosPessoaisDTO';
import type { ErrosFormulario } from '../types/ErrosFormulario';
import { validarRecuperacao } from './validarRecuperacao';

export function validarDadosPessoais(dto: DadosPessoaisDTO): ErrosFormulario<DadosPessoaisDTO> {
  const erros: ErrosFormulario<DadosPessoaisDTO> = validarRecuperacao(dto);
  if (!dto.nomeCompleto.trim())
    erros.nomeCompleto = 'Indique o nome completo.';
  if (!/^\+?[\d\s()-]+$/.test(dto.telemovel.trim()) || !/^\d{9,15}$/.test(dto.telemovel.replace(/\D/g, '')))
    erros.telemovel = 'Indique um telefone com 9 a 15 dígitos.';
  if (dto.palavraPasse.length < 8 || !/[a-zA-Z]/.test(dto.palavraPasse) || !/\d/.test(dto.palavraPasse))
    erros.palavraPasse = 'Use pelo menos 8 caracteres, letras e números.';
  return erros;
}
