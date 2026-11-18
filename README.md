# CampoVivo

Base React Native com Expo e TypeScript. A primeira etapa é uma galeria para experimentar os componentes individualmente.

## Plano

1. Centralizar a paleta, a tipografia Inter, a grelha de 4 px, os raios e as áreas de toque em `src/theme.ts`.
2. Criar componentes reutilizáveis de texto, botão, campo, cartão, mensagem e etiqueta de estado em `src/components`.
3. Conferir as variantes e os estados na galeria. Os botões ativos criam um objeto local com o rótulo e a variante. Os campos usam estado local e o NIF demonstra o estado de erro.
4. Montar o login numa próxima etapa com os mesmos componentes. Usar Context quando houver estado a partilhar entre ecrãs.

A galeria usa `useState` e `useEffect`. Os exemplos ficam em memória durante a execução.

## Executar

```sh
npm install
npm start
```

Abra o projeto no Expo Go compatível com o SDK 54. Para um emulador Android já configurado, use `npm run android`.

Execute `npm run typecheck` para verificar os tipos.
