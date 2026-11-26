export type EmpresaAdmin = {
  id: string; nome: string; localidade: string; nif: string; morada: string;
  responsavel: string; emailResponsavel: string; utilizadores: number; operadores: number;
  campos: number; parcelas: number; area: string;
};

// Dados ilustrativos. Só a Veiga Verde, Lda. consta do Figma; as restantes são fixtures de demonstração.
export const empresasAdmin: readonly EmpresaAdmin[] = [
  { id: 'veiga-verde', nome: 'Veiga Verde, Lda.', localidade: 'Bragança', nif: '509 123 456', morada: 'Rua do Lameiro, 18 · 5300-001 Bragança', responsavel: 'Ana Rodrigues', emailResponsavel: 'ana@veigaverde.pt', utilizadores: 4, operadores: 3, campos: 3, parcelas: 12, area: '27,4 ha' },
  { id: 'hortas-norte', nome: 'Hortas do Norte, Lda.', localidade: 'Chaves', nif: '508 765 432', morada: 'Largo da Horta, 5 · 5400-001 Chaves', responsavel: 'Luís Ferreira', emailResponsavel: 'luis@hortasdonorte.pt', utilizadores: 3, operadores: 2, campos: 2, parcelas: 7, area: '14,2 ha' },
  { id: 'terra-douro', nome: 'Terra do Douro, Lda.', localidade: 'Vila Real', nif: '507 654 321', morada: 'Estrada do Rio, 40 · 5000-001 Vila Real', responsavel: 'Sofia Mendes', emailResponsavel: 'sofia@terradodouro.pt', utilizadores: 3, operadores: 2, campos: 2, parcelas: 6, area: '12,9 ha' },
];

export const totaisAdmin = { empresas: 3, utilizadores: 10, campos: 7 };

export type CampoAdmin = { id: string; nome: string; localidade: string; empresaId: string; area: string; parcelas: number };

export const camposAdmin: readonly CampoAdmin[] = [
  { id: 'quinta-da-veiga', nome: 'Quinta da Veiga', localidade: 'Bragança', empresaId: 'veiga-verde', area: '12,4 ha', parcelas: 4 },
  { id: 'campo-da-ribeira', nome: 'Campo da Ribeira', localidade: 'Chaves', empresaId: 'hortas-norte', area: '9,1 ha', parcelas: 5 },
  { id: 'quinta-do-rio', nome: 'Quinta do Rio', localidade: 'Vila Real', empresaId: 'terra-douro', area: '7,6 ha', parcelas: 3 },
];

export type UtilizadorAdmin = { id: string; nome: string; iniciais: string; tipo: 'Agricultor' | 'Operador'; empresaId: string; email: string; telemovel: string };

export const utilizadoresAdmin: readonly UtilizadorAdmin[] = [
  { id: 'ana', nome: 'Ana Rodrigues', iniciais: 'AR', tipo: 'Agricultor', empresaId: 'veiga-verde', email: 'ana@veigaverde.pt', telemovel: '+351 912 345 678' },
  { id: 'joao', nome: 'João Martins', iniciais: 'JM', tipo: 'Operador', empresaId: 'veiga-verde', email: 'joao@veigaverde.pt', telemovel: '+351 913 456 789' },
  { id: 'maria', nome: 'Maria Lopes', iniciais: 'ML', tipo: 'Operador', empresaId: 'veiga-verde', email: 'maria@veigaverde.pt', telemovel: '+351 914 567 890' },
  { id: 'pedro', nome: 'Pedro Costa', iniciais: 'PC', tipo: 'Operador', empresaId: 'veiga-verde', email: 'pedro@veigaverde.pt', telemovel: '+351 915 678 901' },
  { id: 'luis', nome: 'Luís Ferreira', iniciais: 'LF', tipo: 'Agricultor', empresaId: 'hortas-norte', email: 'luis@hortasdonorte.pt', telemovel: '+351 916 789 012' },
  { id: 'carla', nome: 'Carla Nunes', iniciais: 'CN', tipo: 'Operador', empresaId: 'hortas-norte', email: 'carla@hortasdonorte.pt', telemovel: '+351 917 890 123' },
  { id: 'tiago', nome: 'Tiago Alves', iniciais: 'TA', tipo: 'Operador', empresaId: 'hortas-norte', email: 'tiago@hortasdonorte.pt', telemovel: '+351 918 901 234' },
  { id: 'sofia', nome: 'Sofia Mendes', iniciais: 'SM', tipo: 'Agricultor', empresaId: 'terra-douro', email: 'sofia@terradodouro.pt', telemovel: '+351 919 012 345' },
  { id: 'bruno', nome: 'Bruno Pinto', iniciais: 'BP', tipo: 'Operador', empresaId: 'terra-douro', email: 'bruno@terradodouro.pt', telemovel: '+351 910 123 456' },
  { id: 'ines', nome: 'Inês Rocha', iniciais: 'IR', tipo: 'Operador', empresaId: 'terra-douro', email: 'ines@terradodouro.pt', telemovel: '+351 911 234 567' },
];

export const localidadesAdmin: readonly string[] = Array.from(new Set(empresasAdmin.map(e => e.localidade)));

// Ecrã 29 · Perfil (textos do Figma).
export const administrador = {
  nome: 'Rita Santos', iniciais: 'RS', email: 'admin@campovivo.pt',
  tipoConta: 'Administrador (registo direto na base de dados)', ultimoAcesso: 'Hoje, 08:42',
};
export const resumoPerfilAdmin = {
  empresas: '3 empresas · 1 com alerta',
  utilizadores: '3 agricultores · 7 operadores',
  campos: '7 campos · 26 parcelas',
};

// Ecrã 28 · detalhe da parcela P01 (dados simulados do Figma); as restantes mostram o resumo do mapa.
export const detalheP01Admin = {
  area: '3,2 ha', crescimento: 'Vegetativo · 65%', plantadaEm: '12 ago. 2026', colheitaPrevista: '20 nov. 2026',
  medicoes: 'Humidade 42% · 18 °C · pH 6,4', nota: 'Dados simulados · 1 plantação ativa',
};
export const legendaParcelasAdmin = 'P02 Cebolas · P03 Cenouras · P04 Livre. O administrador consulta os dados sem editar campos, parcelas ou plantações.';
