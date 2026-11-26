# Pendências — CampoVivo

## Conferir ao finalizar a Sprint 1

- [ ] Localizar no Figma os formulários de **edição de dados pessoais** e **edição de dados da empresa**. Conferir se foram desenvolvidos em outro fluxo antes de planejar ou implementar telas adicionais.

A seção “Agricultor · Tarefas, equipa e conta” contém os links **Editar**, mas não contém esses formulários. Por decisão de escopo, os links permanecem sem ação nesta entrega. Não foram criados DTOs de edição nem reutilizados os formulários de cadastro como edição.

Referência: [CampoVivo — Agricultor · Tarefas, equipa e conta](https://www.figma.com/design/2BEYcagsVzrSAkzxvCEB3G/CampoVivo?node-id=2004-110).

## Conferência visual em dispositivo

- [ ] Comparar os nove estados com o Figma no dispositivo e conferir teclado, rolagem e áreas seguras em iOS/Android.

TypeScript, validadores, testes de eventos/DTOs, renderização das nove composições em React Native Web e build web passaram. A conferência visual pelo Opera não foi concluída: a automação não disponibilizou foco/controles da aba local. Os testes de renderização não substituem essa conferência.

## Operador e Administrador

- [ ] Conferir no dispositivo (Expo Go) os ecrãs 21 a 29 e a consola do Metro: cada toque deve produzir uma linha `[Perfil][ecrã] Ação "..."`.
- [ ] Ecrã 22: testar num telemóvel com Expo Go a leitura de um QR real (`campovivo:parcela:P01` a `P04` e um QR qualquer para o 22c), a recusa e a recusa definitiva da permissão, "Abrir definições" e a lanterna. A lógica foi testada com um stub do `expo-camera` e os bundles web e Android compilam, mas a câmara real não foi testada num dispositivo.
- [ ] Ecrã 24c (anexar fotografia) continua simulado: conta fotografias sem abrir câmara nem galeria.
- [ ] O contador de notificações do Operador deriva das fixtures (2 não lidas). O Figma mostra "1 nova" no ecrã 25; confirmar com a equipa qual é o valor esperado.
- [ ] A lanterna do ecrã 22 começa desligada (o Figma mostra-a ativa) para não ligar a luz ao abrir a câmara.
- [ ] O resumo do perfil do Administrador (ecrã 29) indica 26 parcelas, mas as fixtures das empresas somam 25. Confirmar o valor com o Figma.

Verificado sem dispositivo: TypeScript, validações, filtros, formato da consola, mascaramento de palavras-passe, eventos e DTOs dos ecrãs 21 a 29 e renderização com React Native Web.
