import type { EmpresaDTO } from '../dtos/EmpresaDTO';
import type { ErrosFormulario } from '../types/ErrosFormulario';

export function validarEmpresa(dto: EmpresaDTO): ErrosFormulario<EmpresaDTO> {
  const erros: ErrosFormulario<EmpresaDTO> = {};
  for (const campo of ['nomeEmpresa', 'morada', 'localidade', 'localizacao'] as const) {
    if (!dto[campo].trim())
      erros[campo] = 'Preencha este campo.';
  }
  if (!/^[\d\s]+$/.test(dto.nif) || !/^\d{9}$/.test(dto.nif.replace(/\s/g, '')))
    erros.nif = 'O NIF deve ter 9 dígitos.';
  if (!/^\d{4}-\d{3}$/.test(dto.codigoPostal.trim()))
    erros.codigoPostal = 'Use o formato 0000-000.';
  if (!dto.aceitouTermos)
    erros.aceitouTermos = 'Aceite os termos para continuar.';
  return erros;
}
