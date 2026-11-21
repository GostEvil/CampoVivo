import type { RegistarOperadorFormulario } from '../types/RegistarOperadorFormulario';
import type { ErrosFormulario } from '../types/ErrosFormulario';

export function validarRegistarOperador(form: RegistarOperadorFormulario): ErrosFormulario<RegistarOperadorFormulario> {
  const erros: ErrosFormulario<RegistarOperadorFormulario> = {};
  if (!form.nomeCompleto.trim()) erros.nomeCompleto = 'Indique o nome completo.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) erros.email = 'Indique um email válido.';
  if (!/^\+?[\d\s()-]+$/.test(form.telemovel.trim()) || !/^\d{9,15}$/.test(form.telemovel.replace(/\D/g, ''))) erros.telemovel = 'Indique um telefone com 9 a 15 dígitos.';
  if (form.palavraPasseInicial.length < 8 || !/[a-zA-Z]/.test(form.palavraPasseInicial) || !/\d/.test(form.palavraPasseInicial)) erros.palavraPasseInicial = 'Use pelo menos 8 caracteres, letras e números.';
  if (!form.confirmarPalavraPasse || form.confirmarPalavraPasse !== form.palavraPasseInicial) erros.confirmarPalavraPasse = 'As palavras-passe devem ser iguais.';
  return erros;
}
