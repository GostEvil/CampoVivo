# Relatório: navegação do Operador e do Administrador

Este relatório descreve apenas as alterações feitas para acrescentar navegação aos ecrãs do Operador (21 a 25b) e do Administrador (26 a 29) da CampoVivo, com React Navigation.

O trabalho está em duas branches, ambas criadas a partir de `dtoMin`:

- `navegacao/operador`
- `navegacao/administrador`

## 1. Bibliotecas instaladas

| Biblioteca | Versão |
| --- | --- |
| `@react-navigation/native` | ^7.5.3 |
| `@react-navigation/stack` | ^7.12.3 |
| `@react-navigation/bottom-tabs` | ^7.22.1 |
| `react-native-screens` | ~4.16.0 |
| `react-native-gesture-handler` | ~2.28.0 |

## 2. Estrutura escolhida

Cada perfil tem um Stack Navigator cujo primeiro ecrã, `Abas`, é um Bottom Tab Navigator. Os ecrãs de detalhe abrem no Stack, por cima das abas.

```
Operador (Stack)
├── Abas (Tabs): Tarefas · Ler QR · Alertas · Perfil
├── ParcelaTarefa      ecrã 23
├── ConcluirTarefa     ecrã 24b (folha transparente)
├── Observacao         ecrã 24  (modal)
└── Resultado          ecrãs 24d e 24e (sem gesto de voltar)

Administrador (Stack)
└── Abas (Tabs): Empresas · Utilizadores · Campos · Perfil
```

O Administrador não tem ecrãs de detalhe: nos ecrãs 26 a 28 a seleção atualiza o próprio ecrã.

### Decisões

- **O design do Figma mantém-se.** Todos os navegadores usam `headerShown: false` e o Tab Navigator não desenha a barra nativa (`tabBar={() => null}`). O cabeçalho e a barra de abas continuam a ser os componentes que já existiam.
- **Entre ecrãs passam só IDs** em `route.params`. Os dados vêm das fixtures e do Context, e não se passam callbacks.
- **Terminar sessão** faz `reset()` ao Stack do perfil. Como não há autenticação nesta Sprint, volta à primeira aba.

## 3. Alterações comuns aos dois perfis

| Ficheiro | O que mudou |
| --- | --- |
| `App.tsx` | Importa `react-native-gesture-handler` em primeiro lugar e envolve a app em `NavigationContainer`. A constante `perfil` escolhe o que abre. As pré-visualizações passaram para a função `Previas()`. |
| `AgricultorScreen.tsx` | Nova propriedade opcional `onVoltar`, ligada ao botão Voltar/Fechar. |
| `NavegacaoInferior.tsx` | Nova propriedade opcional `onSelecionar` na `BarraNavegacao`, para as abas reagirem ao toque. |
| `REGRAS_DESENVOLVIMENTO.md` | A navegação passa a ser permitida nestes dois perfis, com uma secção a descrever as regras. |

As duas propriedades novas são opcionais, por isso os ecrãs do Agricultor continuam iguais.

## 4. Operador

### Ficheiros novos

| Ficheiro | Conteúdo |
| --- | --- |
| `src/operador/navegacao/OperadorNavegacao.tsx` | O Stack e o Tab Navigator. |
| `src/operador/navegacao/tipos.ts` | Tipos das rotas e dos parâmetros. |
| `src/operador/utils/semLigacao.ts` | Indica se não há ligação, para escolher entre o ecrã 24d e o 24e. Usa `navigator.onLine`, por isso só deteta a falta de ligação no browser. |

`NavegacaoOperador.tsx` passa a mudar de aba com `navigate` e `OperadorScreen.tsx` passa a fazer `goBack()` no botão Voltar/Fechar.

### Navegação por ecrã

| Ecrã | Ação do utilizador | Navegação |
| --- | --- | --- |
| 21 · As minhas tarefas | Tocar numa tarefa | `navigate('ParcelaTarefa', { parcelaId })` |
| 21 · Sem tarefas | "Ler código QR de uma parcela" | `navigate('Ler QR')` |
| 22 · Ler código QR | "Ver parcela e tarefa" ou tocar na tarefa | `navigate('ParcelaTarefa', { parcelaId })` |
| 23 · Parcela e tarefa | "Concluir tarefa" | `navigate('ConcluirTarefa', { tarefaId })` |
| 23 · Parcela e tarefa | "Registar observação" | `navigate('Observacao', { tarefaId })` |
| 24b · Concluir tarefa | Fechar | `goBack()` |
| 24b · Concluir tarefa | Concluir com confirmação marcada | `replace('Resultado', { tarefaId, offline })` |
| 24b · Concluir tarefa | "Registar observação completa" | `replace('Observacao', { tarefaId })` |
| 24 · Concluir e observar | Guardar formulário válido | `replace('Resultado', { tarefaId, offline })` |
| 24d e 24e · Resultado | "Voltar às minhas tarefas" | `popTo('Abas', { screen: 'Tarefas' })` |
| 24d · Resultado | "Ler próximo código QR" | `popTo('Abas', { screen: 'Ler QR' })` |
| 25 · O meu perfil | "Terminar sessão" | `getParent().reset(...)` |

Usou-se `replace` para que o botão de voltar não reabra um formulário já submetido.

### Outras alterações necessárias

- **Ecrã 22:** a aba continua montada quando se abre outro ecrã, por isso a câmara só fica ativa com o ecrã visível (`useIsFocused`). Ao voltar, o leitor regressa ao estado de procura (evento `focus`).
- **Ecrã 24b:** deixou de desenhar o ecrã 23 por baixo de si. Como a rota é um `transparentModal`, a parcela verdadeira fica visível. Foi limitado a 480 px de largura, como os outros ecrãs.
- **Ecrãs 23, 24, 24b e 24d:** passam a receber os dados através de `route.params`, em vez de valores fixos ou propriedades.

## 5. Administrador

| Ficheiro | O que mudou |
| --- | --- |
| `src/administrador/navegacao/AdministradorNavegacao.tsx` | Novo: o Stack e o Tab Navigator. |
| `src/administrador/navegacao/tipos.ts` | Novo: tipos das rotas. |
| `NavegacaoAdministrador.tsx` | Muda de aba com `navigate`. |
| `PerfilAdministradorScreen.tsx` | "Terminar sessão" faz `getParent().reset(...)`. |

## 6. Testes

- `scripts/check-perfis-interactions.cjs` passou a simular o React Navigation. No Operador, verifica também o destino e os `route.params` de cada navegação.
- `npx tsc --noEmit` e os scripts `check-*` passam nas duas branches.
- Os fluxos foram experimentados no browser. Não foram testados em telemóvel nem em emulador.

## 7. Commits

### `navegacao/operador`

| Commit | Mensagem |
| --- | --- |
| `f3900e4` | feat(navegacao): React Navigation, NavigationContainer e Voltar/abas com ação opcional |
| `eeb4360` | feat(operador): navegador Stack com Tab Navigator aninhado |
| `99a157b` | feat(operador): navegação no ecrã 21 · As minhas tarefas |
| `0f0791e` | feat(operador): navegação no ecrã 22 · Ler código QR |
| `e5c700d` | feat(operador): navegação no ecrã 24b · Concluir tarefa |
| `3072083` | feat(operador): navegação no ecrã 23 · Parcela e tarefa |
| `0038a4f` | feat(operador): navegação no ecrã 24 · Concluir e observar |
| `b9b0c03` | feat(operador): navegação no ecrã 24d/24e · Resultado da tarefa |
| `e312781` | feat(operador): navegação no ecrã 25 · O meu perfil |
| `0cd5e5f` | test(perfis): React Navigation simulado nas interações do Operador e Administrador |
| `b3f7f3d` | test(operador): verifica destinos e route.params das navegações do Operador |

### `navegacao/administrador`

| Commit | Mensagem |
| --- | --- |
| `8fb3239` | feat(navegacao): React Navigation, NavigationContainer e Voltar/abas com ação opcional |
| `c791458` | test(perfis): React Navigation simulado nas interações do Operador e Administrador |
| `0113e83` | feat(administrador): navegador Stack com Tab Navigator aninhado |
| `0b0a53f` | feat(administrador): navegação no ecrã 29 · Perfil |

Os ecrãs 25b, 26, 27 e 28 não têm commit próprio porque não têm botões que mudem de ecrã. A troca de abas é tratada pelo navegador e pela barra.
