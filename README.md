# CampoVivo

Aplicativo React Native com Expo e TypeScript. Inclui uma galeria de componentes e as prévias de Acesso e de Agricultor · Campos e mapa da primeira Sprint.

## Plano

1. Centralizar a paleta, a tipografia Inter, a grelha de 4 px, os raios e as áreas de toque em `src/theme.ts`.
2. Criar componentes reutilizáveis de texto, botão, campo, cartão, mensagem e etiqueta de estado em `src/components`.
3. Conferir as variantes e os estados na galeria. Os botões ativos criam um objeto local com o rótulo e a variante. Os campos usam estado local e o NIF demonstra o estado de erro.
4. Montar as telas de Acesso com os mesmos componentes e Context para os DTOs submetidos em memória.

A galeria usa `useState` e `useEffect`. Os exemplos ficam em memória durante a execução.

## Sprint 1 — Acesso

As oito telas/estados de Acesso estão em `src/acesso/screens/`, com um componente de tela por arquivo e o erro de login como variante de `EntrarScreen`. No `App.tsx`, deixe somente uma opção descomentada. O login e a galeria continuam disponíveis para prévia.

Os formulários usam `useState`, validam os dados e registram DTOs tipados em memória usando `useContext`. O reenvio de email usa `useEffect` para o temporizador com limpeza. Não há backend, navegação ou persistência. Dados pessoais e empresa são submissões independentes.

Inspecione `ultimosDTOs` no estado de `AcessoProvider` pelo React DevTools. A submissão registra o DTO sem apresentar avisos técnicos. Nenhuma senha é impressa no console. As telas de sucesso usam dados fictícios; suas mensagens não representam operações reais.

Consulte [REGRAS_DESENVOLVIMENTO.md](./REGRAS_DESENVOLVIMENTO.md) para as regras da Sprint, exemplos dos hooks, contratos e checklist das próximas telas.

## Organização do módulo

`src/acesso/` agrupa a funcionalidade de Acesso por responsabilidade:

- `screens/`: composição das telas, estado dos formulários e submissões.
- `dtos/`: um contrato por arquivo; `types/`: tipos auxiliares e o mapa de DTOs do Context.
- `validators/`: funções puras de validação, sem React ou dependência das telas.
- `components/`: componentes específicos de Acesso, com propriedades e estilos locais.
- `context/`: Provider e armazenamento em memória; `hooks/`: consumo do Context e contador de reenvio.
- `constants/`: dados demonstrativos; `assets/`: referências às fotografias e catálogo gerado dos ícones.

Os componentes genéricos permanecem em `src/components/`, o tema em `src/theme.ts` e os arquivos originais das imagens em `src/assets/acesso/`. Os imports são diretos, sem arquivos agregadores. Não há camada de serviços ou repositórios nesta Sprint.

## Sprint 1 — Agricultor · Campos e mapa

O `App.tsx` abre **04 · Os seus campos**. Comente a opção ativa e descomente uma prévia por vez. Além dos estados **04 a 07b** do Figma, a tela **07** tem uma variante de criação com o formulário vazio.

O módulo está em `src/agricultor/campos/`. Listas, mapas e indicadores usam dados locais fictícios. Guardar um campo, confirmar coordenadas ou confirmar a eliminação registra o DTO em `ultimosDTOs` do `CamposProvider`, inspecionável no React DevTools. Os painéis 07a e 07b abrem diretamente pela seleção no `App.tsx`. A lista demonstrativa permanece disponível após as submissões.

Os assets do Figma ficam em `src/assets/campos/`. Execute `node scripts/prepare-campos-assets.cjs` após alterar os SVGs originais.

## Executar

```sh
npm install
npm start
```

Abra o projeto no Expo Go compatível com o SDK 54. Para um emulador Android já configurado, use `npm run android`.

Execute `npm run typecheck` para verificar os tipos.

Execute `node scripts/check-access-validation.cjs` e `node scripts/check-campos-validation.cjs` para conferir os cenários válidos e inválidos dos formulários. Para verificar o bundle web, use `npx expo export --platform web`.
