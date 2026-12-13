# Regras de desenvolvimento — CampoVivo

Este guia registra as decisões aplicadas aos fluxos de Acesso e Agricultor (Campos e mapa; Parcelas e plantações; Tarefas, Equipa e Conta) e orienta os próximos desenvolvedores. A base é React Native com Expo e TypeScript; os layouts seguem o arquivo CampoVivo no Figma.

## Limites da Sprint 1

- Implementar as telas e estados locais de Acesso, Agricultor · Campos e mapa, Agricultor · Parcelas e plantações e os nove estados de Agricultor · Tarefas, equipa e conta.
- Não chamar backend: não usar fetch, Axios, endpoints, serviços de autenticação ou envio real de emails.
- Não implementar navegação. Cada tela funciona sozinha; links de navegação permanecem sem ação e sem avisos.
- Não persistir dados: não usar AsyncStorage, localStorage ou banco de dados.
- Encerrar cada submissão na formação e no registro de um DTO em memória. Não simular uma sessão autenticada.
- Dados pessoais e empresa geram DTOs separados. A tela da empresa não exige que a etapa anterior tenha sido preenchida.

Esses limites valem para esta Sprint. Backend, navegação e persistência precisam de definição própria quando entrarem no escopo de uma próxima Sprint.

## Hooks obrigatórios e suas responsabilidades

### useState

Usar para valores de campos, mensagens, erros, checkbox e visibilidade da senha. Os campos devem ser controlados por `value` e `onChangeText`.

```tsx
const [email, setEmail] = useState('');
<TextField label="Email" value={email} onChangeText={setEmail} />
```

Manter o formulário na tela. Digitar não deve atualizar automaticamente o DTO submetido no Context.

### useContext

Usar `useAcesso()` dentro de `AcessoProvider` para registrar a última submissão válida de cada formulário. O Provider usa `useState` e mantém cópias dos DTOs em memória.

```tsx
const { registrarDTO } = useAcesso();
registrarDTO('recuperacao', { email: email.trim() });
```

O Context não é um backend nem comprova que a conta existe. Para outras áreas, criar um Context somente se houver estado compartilhado; não colocar todos os campos da aplicação em um único Context global.

### useEffect

Usar para efeitos externos ao cálculo da renderização, como carregamento de fontes e temporizadores. Cancelar temporizadores e inscrições na função de limpeza. O contador de reenvio está no hook `useReenvioCountdown`, consumido por `EmailEnviadoScreen`.

Não usar `useEffect` para submeter formulários ou construir DTOs ao digitar. Essas ações pertencem ao evento do botão. Não adicionar efeitos artificiais apenas para cumprir o requisito dos hooks.

## Fluxo de submissão

1. Ler os valores atuais do formulário.
2. Validar e apresentar os erros junto aos campos.
3. Interromper se houver erro; preservar o último DTO válido.
4. Construir um objeto tipado, normalizando apenas os campos definidos.
5. Registrar o DTO no Context.
6. Permanecer na mesma tela, sem exibir avisos técnicos ou confirmações de simulação.

```tsx
const erros = validarRecuperacao({ email });
setError(erros.email);
if (erros.email) return;
registrarDTO('recuperacao', { email: email.trim() });
```

Os contratos ficam em `src/acesso/dtos/`, cada um em seu próprio arquivo; as validações ficam em `src/acesso/validators/`, também separadas por formulário. Tipar novos DTOs explicitamente e evitar `any`.

| DTO | Conteúdo |
| --- | --- |
| LoginDTO | email, palavraPasse |
| RecuperarSenhaDTO | email |
| DadosPessoaisDTO | nomeCompleto, email, telemovel, palavraPasse |
| EmpresaDTO | nomeEmpresa, nif, morada, codigoPostal, localidade, localizacao, aceitouTermos |

Remover espaços nas extremidades dos textos; no NIF, remover os espaços de formatação. Manter telefone, NIF e código postal como strings. Não modificar nem aplicar `trim()` à senha enviada.

Validar email, obrigatoriedade, telefone com 9 a 15 dígitos, NIF com 9 dígitos e código postal `0000-000`. O cadastro exige senha com pelo menos oito caracteres, letras e números; o login exige somente uma senha preenchida. Não há validação fiscal de dígito verificador nesta Sprint.

## Seleção das telas

Em `App.tsx`, dentro dos Providers aninhados `AcessoProvider`, `CamposProvider`, `ParcelasProvider` e `AgricultorProvider`, deixar somente uma tela descomentada entre todos os fluxos. Todas as opções já estão importadas e listadas e compartilham a mesma área de exibição.

```tsx
<AcessoProvider>
  <CamposProvider>
    <ParcelasProvider>
      <AgricultorProvider>
        {/* <EntrarScreen /> */}
        {/* <OsSeusCamposScreen /> */}
        {/* <ParcelasScreen /> */}
        <PerfilScreen />
      </AgricultorProvider>
    </ParcelasProvider>
  </CamposProvider>
</AcessoProvider>
```

`<EntrarScreen demonstrarErro />` mostra o erro de credenciais do Figma. O texto das tentativas é ilustrativo: não há contador ou bloqueio real. As telas Email enviado e Conta criada usam dados fictícios e não confirmam operações reais. Os formulários normais começam vazios.

Para inspecionar os DTOs, usar React DevTools no estado de `AcessoProvider` (`ultimosDTOs`). Não imprimir senhas no console, em mensagens, screenshots ou no README. O DTO completo só existe em memória para demonstrar o contrato solicitado.

## Convenções reutilizáveis

### Organização arquitetural

Manter cada funcionalidade em seu módulo. Dentro de `src/acesso/`, usar as seguintes responsabilidades:

| Pasta | Responsabilidade |
| --- | --- |
| `dtos/` | Um DTO por arquivo, contendo somente o contrato dos dados. |
| `types/` | Tipos auxiliares, como `ErrosFormulario` e `AcessoDTOs`, que reúne os contratos para o Context. |
| `screens/` | Uma tela por arquivo, com a composição visual, os campos controlados e os eventos de submissão. |
| `components/` | Componentes específicos de Acesso; cada arquivo mantém suas propriedades e seus estilos. |
| `context/` | Provider, contrato do Context e estado compartilhado em memória. |
| `hooks/` | Consumo do Context (`useAcesso`) e contador de reenvio. |
| `validators/` | Funções puras de validação e auxiliares comuns, sem importar React, Context ou telas. |
| `constants/` | Dados demonstrativos. |
| `assets/` | Referências às fotografias e arquivo gerado de ícones. |

Usar imports diretos para os arquivos e `import type` para contratos. Evitar dependências circulares: DTOs e tipos não importam telas; validadores dependem somente de contratos e funções puras; o Context não depende da interface. Os componentes específicos podem reutilizar os genéricos de `src/components/`.

Os estilos devem ficar junto do componente ou da tela que os utiliza. Não recriar um arquivo global misturando os estilos de todas as telas. Estilos pequenos e iguais em telas distintas podem permanecer locais; tokens globais continuam no tema. A variante de erro de login permanece em `EntrarScreen`, sem duplicar a tela.

Para adicionar outra tela, criar seu arquivo em `screens/`, seu DTO em `dtos/` e seu validador em `validators/` quando houver formulário. Atualizar o mapa `AcessoDTOs` e os testes se a tela precisar registrar um novo tipo de submissão; importar a tela diretamente no `App.tsx` e deixá-la comentada. Não adicionar serviços, repositórios ou novas bibliotecas apenas para organizar arquivos.

### Componentes e assets

- Reaproveitar `AppText`, `Button`, `TextField`, `Card`, `Notice` e `StatusBadge` antes de criar alternativas.
- Centralizar cores, espaçamento e tipografia em `src/theme.ts`. Manter estilos com `StyleSheet`.
- Usar componentes nativos, campos acessíveis, área de toque adequada e rótulos para controles sem texto.
- Prever rolagem, teclado aberto e telas estreitas. Usar áreas seguras reais do dispositivo; não desenhar relógio ou bateria falsos.
- Guardar os assets do Figma no projeto. Não usar os links temporários do Figma em runtime nem substituir os ícones por emojis.
- Os SVGs originais estão em `src/assets/acesso`. `node scripts/prepare-access-assets.cjs` gera `src/acesso/assets/icons.generated.ts` sem alterar os desenhos ou dimensões. Executar novamente se os SVGs utilizados mudarem; não editar o arquivo gerado manualmente.
- Preservar a galeria de componentes como opção de visualização e evitar alterações fora do escopo.

## Verificações antes da entrega

- Executar `npm run typecheck`.
- Abrir cada tela isoladamente e comparar com o Figma.
- Testar campos vazios e inválidos; verificar que nenhum DTO novo foi registrado.
- Submeter valores válidos e inspecionar o objeto em memória, incluindo os tipos e a preservação da senha.
- Testar mostrar/ocultar senha, checkbox, rolagem e teclado.
- Na prévia Email enviado, aguardar a liberação do reenvio, reenviar e conferir o reinício em 60 segundos.
- Confirmar que botões não navegam, não enviam dados à rede e não persistem informações.

## Agricultor — Tarefas, Equipa e Conta

### Organização e hooks

Manter `src/agricultor/` como módulo independente, com as mesmas responsabilidades de pastas descritas acima. Um DTO e uma tela por arquivo; a seleção de parcela é uma variante de `CriarTarefaScreen`. Os componentes de Agricultor não importam componentes internos de Acesso. Reutilizar os componentes genéricos e o tema antes de criar alternativas. Os vetores locais estão em `src/agricultor/assets/icons.ts`; não dependem do gerador de assets de Acesso.

Usar `useAgricultor()` dentro de `AgricultorProvider`. Os campos ficam em `useState` na tela. `ultimosDTOs` mantém cópias das últimas submissões válidas; `notificacoes` mantém o estado de leitura. O Provider é independente de autenticação e dos DTOs de Acesso. Não criar `useEffect` para filtrar listas, limpar campos dependentes ou formar DTOs: calcular filtros durante a renderização e limpar dependências nos eventos. O efeito de fontes no App e o contador de Acesso continuam preservados.

### Contratos e submissões

| DTO | Campos |
| --- | --- |
| `CriarTarefaDTO` | empresaId, titulo, tipoAcao, ambito, campoId, operadorId, data, hora, prioridade, instrucoes; parcelaId para âmbito parcela/plantacao e plantacaoId somente para plantacao. |
| `RegistarOperadorDTO` | empresaId, perfil fixo operador, nomeCompleto, email, telemovel, palavraPasseInicial. |
| `MarcarNotificacoesLidasDTO` | empresaId, notificacaoIds. |

Criar tarefa valida com o catálogo recebido e o ID da empresa, antes de construir o DTO no botão. O destino usa uma união discriminada por `ambito`: campo não leva parcela/plantação; parcela não leva plantação. IDs são strings estáveis das fixtures. Datas são digitadas como `DD/MM/AAAA` e convertidas para `YYYY-MM-DD` somente após validação; horas são `HH:mm`. Validar dias reais, anos bissextos e hora entre 00:00 e 23:59. Datas passadas são aceitas nesta Sprint. Instruções são opcionais.

Campo e operador precisam pertencer à empresa, parcela ao campo e plantação à parcela. Parcela livre não permite submissão no âmbito plantação. Mudar campo limpa parcela e plantação; mudar parcela limpa plantação; mudar âmbito remove os identificadores que deixaram de fazer sentido. Cancelar um seletor não modifica o formulário; confirmar aplica a escolha. Se um campo não tem opções, apresentar o estado vazio.

Registar operador aplica os mesmos critérios de nome/email/telefone/senha do cadastro de Acesso e exige confirmação idêntica. A confirmação não entra no DTO. Usar trim nos textos, preservando a palavra-passe inicial. Perfil e empresa não são editáveis. A submissão inválida preserva o último DTO válido. Não atualizar listas de tarefas ou operadores ao submeter.

### Interações e demonstração

- Listas usam fixtures fixas da empresa Veiga Verde, Lda., com data de referência 11/10/2026. Contagens de tarefas e operadores correspondem aos registros demonstrativos.
- Tarefas filtra por estado e ordena por data/hora. Equipa pesquisa por nome/email e permite selecionar um operador para ver seus detalhes na mesma tela.
- Marcar como lidas identifica as notificações não lidas da empresa, registra seus IDs e atualiza o estado de leitura na mesma atualização do Context. Se não houver nenhuma, não substituir o último DTO por uma operação vazia.
- O contador de Perfil deriva do mesmo estado das notificações. Nenhum dado sobrevive ao recarregamento do app.
- Formulários normais começam com textos vazios. `<CriarTarefaScreen selecionarParcela />` abre a demonstração preenchida com o seletor de parcela visível. Confirmações usam fixtures e funcionam isoladamente.
- Botões de navegação, Fechar/Voltar da tela, Editar e Terminar sessão permanecem sem ação e sem avisos. Fechar/cancelar seletores internos funciona localmente.
- Não criar telas de edição nesta entrega. Conferir [PENDENCIAS.md](./PENDENCIAS.md) ao finalizar para verificar se elas existem em outros fluxos.

### Verificação do módulo

Executar TypeScript, os scripts de validação de Acesso e Agricultor, `node scripts/check-agricultor-interactions.cjs` e o build web. O teste de interações verifica eventos/DTOs com um adaptador de hooks e a composição das nove opções com React/React Native Web. Conferir também os nove estados visualmente no dispositivo, teclado/rolagem, confirmação/cancelamento dos seletores, filtros, pesquisa e visibilidade das senhas. Verificar erros de vínculo entre destinos, parcela livre, datas impossíveis, horas inválidas e confirmação da senha. Senhas nunca devem aparecer em logs, avisos ou documentação.

## Exceções: Operador e Administrador

Estas exceções valem **só** para `src/operador/` (ecrãs 21 a 25b) e `src/administrador/` (ecrãs 26 a 29). Acesso e Agricultor seguem as regras anteriores. Mantêm-se: sem backend, sem persistência, sem `any` e palavras-passe nunca visíveis na consola.

| Regra geral | Exceção nestes perfis |
| --- | --- |
| Não imprimir DTOs; inspecionar pelo React DevTools. | Todo o DTO criado, submetido, alterado ou lido é impresso com `registarDTONaConsola`, que mascara palavras-passe. |
| Sem pedidos ao backend. | Continua sem `fetch`; os pedidos que seriam feitos são descritos com `registarPedidoNaConsola` (método, rota, query e nome do DTO do corpo). |
| Não instalar bibliotecas apenas para organizar. | É permitido instalar `expo-camera` para o leitor QR do ecrã 22. |
| Context só com estado partilhado. | O Administrador passa a ter `AdministradorContext` (DTO dos filtros aplicados e empresa selecionada). |
| Não implementar navegação. | Operador e Administrador navegam com React Navigation (`@react-navigation/native`, `stack` e `bottom-tabs`). |

### Navegação

- Em cada perfil, um Stack Navigator cujo primeiro ecrã (`Abas`) é um Bottom Tab Navigator com as quatro abas. Os ecrãs de detalhe entram no Stack e escondem a barra de abas.
- `headerShown: false` em todos os navegadores: o cabeçalho e a barra de abas são os componentes do Figma (`AgricultorScreen`, `BarraNavegacao`). Voltar/Fechar chamam `navigation.goBack()` e as abas chamam `navigation.navigate(aba)`.
- `App.tsx` escolhe o perfil aberto com a constante `perfil`. Acesso e Agricultor continuam em `<Previas />`, sem navegação.
- Entre ecrãs passam só IDs em `route.params`; os dados vêm das fixtures e do Context. Nunca passar callbacks nos parâmetros.
- Terminar sessão faz `reset()` do Stack do perfil para o ecrã inicial.

### Consola

- A consola recebe **só** DTOs com dados e pedidos simulados. Toques, navegação, texto escrito, seletores, erros de validação, câmara e botões sem ação não escrevem nada.
- DTOs impressos: formulários submetidos e válidos (`conclusaoTarefa`, `observacaoTarefa`), leitura ou introdução manual de um código válido (`leituraQr`), alertas marcados como lidos (`leituraAlertas`) e filtros aplicados (`filtro`). Pesquisa por texto e seleções por toque não geram DTO.
- Formato dos pedidos: `[Operador][22 · Ler QR] Pedido simulado GET /parcelas/P01?operadorId=joao`. Os nomes dos ecrãs estão em `constants/ecras.ts` de cada módulo.
- Registar no handler do evento, nunca durante a renderização.
- Os Contexts expõem `registarPedido`. Os ecrãs usam `usePedidos(ecra, rotaInicial?)`, que faz o GET inicial e devolve a função de pedido já associada ao ecrã.

### Pedidos simulados

| Situação | Pedido |
| --- | --- |
| Abrir um ecrã de lista ou perfil | Um `GET` (ex.: `/operadores/joao/tarefas`, `/admin/empresas`, `/utilizador/me`). |
| Separadores e pesquisa por texto | Nenhum: os dados já estão carregados e filtram no cliente, durante a renderização. |
| Filtros com "Aplicar" ou confirmação de seletor | Um `GET` com os filtros como query params (`?empresaId=&tipo=`). |
| Submeter formulário | `POST`/`PATCH` depois da validação, com o DTO no corpo. |
| Ação rápida (marcar como lidas) | `PATCH` imediato com atualização otimista no Context. |
| Ler um QR | Um só `GET /parcelas/:id?operadorId=` com a parcela e as tarefas (sem N+1). |

As rotas estão em `constants/rotas.ts`. O backend, quando existir, volta a validar tudo.

### Hooks nestes perfis

- `useState`: campos, filtros pendentes e aplicados, pesquisa, seleções, erros, folhas, seletores e estado do leitor QR.
- `useContext`: sempre por `useOperador()` / `useAdministrador()`. O Operador guarda as notificações; os contadores dos ecrãs 21, 25 e 25b derivam delas.
- `useEffect`: só para efeitos reais (o GET inicial ao abrir o ecrã). As listas filtradas são calculadas na renderização com as funções puras de `administrador/validators/filtrarConsulta.ts`.

### Formulários do Operador

- 24 e 24b começam vazios e sem confirmação marcada; o estado do Figma é a prop `demonstrarPreenchido`.
- A data de colheita usa `dataParaISO` do Agricultor: rejeita dias impossíveis e trata anos bissextos; no DTO segue como `YYYY-MM-DD` ou `null`.
- Dados demonstrativos ficam em `constants/demonstracao.ts`; cores fixas do leitor QR e do diálogo de permissão em `theme.ts` (`leitorQr`, `dialogoSistema`).

### Câmara do leitor QR (ecrã 22)

- `CameraView` com `barcodeScannerSettings={{ barcodeTypes: ['qr'] }}` e `onBarcodeScanned` só no estado "procurar" (`undefined` nos restantes).
- Permissão com `useCameraPermissions`. O estado da permissão é derivado por `acessoCamera` (`validators/lerCodigoParcela.ts`): por pedir, concedida, recusada (pode pedir de novo) ou definitiva (só pelas definições do sistema, com `Linking.openSettings`).
- O conteúdo é interpretado por `lerCodigoParcela` (`campovivo:parcela:P01` a `P04`). Válido: estado "lido", DTO `leituraQr` e `GET /parcelas/:id?operadorId=`. Inválido: estado "naoReconhecido", sem DTO.
- Introdução manual (estado "manual"): "Código manual" e "Introduzir código manualmente" abrem uma folha preenchida com `codigoManualDemonstracao` (`P01`). `lerCodigoManual` aceita `P01` a `P04` ou o conteúdo completo do QR; um código válido segue o mesmo percurso de uma leitura (DTO `leituraQr`, GET e estado "lido") e não precisa da câmara.
- Uma `useRef` bloqueia leituras repetidas até "Ler outro código" ou "Tentar novamente": o leitor dispara várias vezes antes de a nova renderização retirar o handler.
- As mudanças de estado são locais ao ecrã; a prop `estado` do `App.tsx` só define o estado inicial. O ecrã 24c (anexar fotografia) continua simulado.

### Verificação

Além das verificações anteriores, executar `node scripts/check-operador-validation.cjs`, `node scripts/check-administrador-validation.cjs`, `node scripts/check-registo-consola.cjs` e `node scripts/check-perfis-interactions.cjs`.
