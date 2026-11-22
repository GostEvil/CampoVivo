export type EmpresaAdmin = {
  id: string; nome: string; localidade: string; nif: string; morada: string;
  responsavel: string; emailResponsavel: string; utilizadores: number; operadores: number;
  campos: number; parcelas: number; area: string;
};

// Dados ilustrativos. Só a Veiga Verde, Lda. consta do Figma; as restantes são fixtures de demonstração.
export const empresasAdmin: readonly EmpresaAdmin[] = [
  { id: 'veiga-verde', nome: 'Veiga Verde, Lda.', localidade: 'Bragança', nif: '509 123 456', morada: 'Rua do Lameiro, 18 · 5300-001 Bragança', responsavel: 'Ana Rodrigues', emailResponsavel: 'ana@veigaverde.pt', utilizadores: 4, operadores: 3, campos: 3, parcelas: 12, area: '27,4 ha' },
  { id: 'hortas-norte', nome: 'Hortas do Norte, Lda.', localidade: 'Chaves', nif: '508 765 432', morada: 'Largo da Horta, 5 · 5400-001 Chaves', responsavel: 'Rui Carvalho', emailResponsavel: 'rui@hortasdonorte.pt', utilizadores: 3, operadores: 2, campos: 2, parcelas: 7, area: '14,2 ha' },
  { id: 'terra-douro', nome: 'Terra do Douro, Lda.', localidade: 'Vila Real', nif: '507 654 321', morada: 'Estrada do Rio, 40 · 5000-001 Vila Real', responsavel: 'Sofia Mendes', emailResponsavel: 'sofia@terradodouro.pt', utilizadores: 3, operadores: 2, campos: 2, parcelas: 6, area: '12,9 ha' },
];

export const totaisAdmin = { empresas: 3, utilizadores: 10, campos: 7 };

export type CampoAdmin = { id: string; nome: string; localidade: string; empresaId: string; area: string; parcelas: number };

export const camposAdmin: readonly CampoAdmin[] = [
  { id: 'quinta-da-veiga', nome: 'Quinta da Veiga', localidade: 'Bragança', empresaId: 'veiga-verde', area: '12,4 ha', parcelas: 4 },
  { id: 'campo-da-ribeira', nome: 'Campo da Ribeira', localidade: 'Chaves', empresaId: 'hortas-norte', area: '9,1 ha', parcelas: 5 },
  { id: 'quinta-do-rio', nome: 'Quinta do Rio', localidade: 'Vila Real', empresaId: 'terra-douro', area: '7,6 ha', parcelas: 3 },
];
