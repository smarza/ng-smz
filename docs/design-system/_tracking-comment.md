## Acompanhamento da épica

Lista viva do que já foi entregue e do que falta; este comentário é atualizado a cada PR. Última atualização: 2026-11-29.

### #96 — 1/6 Fundação ✅ (PR #102, mergeado em `staging`, `21.10.0-next.26`)
- [x] Inventário, paridade de layouts e ADR 0001
- [x] Galeria de referência do kit e regressão visual em claro e escuro
- [x] Catálogo de tokens e artefatos gerados
- [x] Motor de tema: arquivo de tema, modos, densidade, escala, escopo, CLI `smz-theme build`
- [x] Integração no core (`setTheme`) e demos pelo arquivo de tema
- [x] Gates no CI e teste de efeito por token

### #97 — 2/6 ui-kit no contrato ✅ (PR #103, mergeado em `staging`, `21.10.0-next.27`)
- [x] Galeria do core (27 módulos) e da casca do layout (5 peças), gravadas antes da migração
- [x] Camada de token de componente: 1027 tokens em 45 componentes
- [x] Campos de texto herdando dos tokens do `input`
- [x] Estado inválido em todos os controles de formulário
- [x] Props padrão vindas do tema; `data-smz-part` nas partes estáveis
- [x] Gate de classe contra token; gate de valores de estilo fixos do kit em zero

### #98 — 3/6 core no contrato ✅ (PR #104, mergeado em `staging`, `21.10.0-next.28`)
- [x] Infraestrutura: layouts legados fora do gate, conferência nas três libs, tokens lidos em CSS com reserva vinda do catálogo
- [x] Tabelas, easy-table e árvore com detalhes
- [x] Diálogos dinâmicos, formulários, export dialog e dock
- [x] Mensagens, notificações, faqs, cards, documentos, comentários, timeline, info-date, svg e access
- [x] Paletas de gráfico (primitivos do tema), gráficos, gauge e login
- [x] CSS do PrimeNG que não alcançava mais nada removido; gate de valores de estilo fixos do core em zero
- [x] Legado congelado marcado como `@deprecated`; preset Tailwind do core sem a escala `surface-N`
- [x] Bugs corrigidos no caminho: linha selecionada da tabela sem destaque, tabela extra-small igual à small, comentários que não renderizavam
- [ ] Entrada do `smz-access` na galeria (depende de `.authorization()` e da API; o teste de efeito desse grupo está como `fixme`)

Ficou diferente do plano, com o motivo:
- `important: true` do preset do core continua até a 22.0: tirar agora muda quase todas as telas.
- Aliases legados sensíveis ao modo escuro passam para o #99, porque moram no `@ngx-smz/layout`.
- A regressão visual da galeria ficou mais rígida (0,02 por pixel, até 16 pixels por captura). Com a régua antiga zerada, o toast e o filtro do select da `next.27` diferem em até 3 níveis de cor por canal; está registrado no CHANGELOG.

### #99 — 4/6 layout, paridade e presets ✅ (PR #105, mergeado em `staging`, `21.10.0-next.29`)
- [x] Casca sobre tokens `layout.*` e `layoutErrors.*`; gate de valores de estilo fixos em zero nas três bibliotecas
- [x] Aliases legados (`--surface-*`) sensíveis ao modo
- [x] Paridade com os layouts do core: menu horizontal e slim, largura da sidebar, slots na topbar e no rodapé, rodapé com textos e imagens, perfil, notificações, loader, toast, assistência e layout por rota
- [x] Configurador sobre o motor de tema e os primitivos de paleta
- [x] Guia de migração (`docs/design-system/migracao-layout.md`); apps athena e hephaestus migrados
- [x] Aviso de depreciação em desenvolvimento nos layouts antigos
- [x] Presets `default`, `legacyPrime`, `athena`, `hephaestus`, com teste de contraste e seletor no demos
- [ ] Decisão pendente: contraste do verde de sucesso (texto branco dá 3,30:1, abaixo de AA)
- [ ] Decisão pendente: o dock ainda é usado pelo consumidor? (sem equivalente na casca nova)

Ficou para a validação no consumidor (#101), anotado no guia: ícone configurável do botão de menu, título da página em maiúsculas, loader automático durante requisições e as peças que o `smz-ui-outlet` montava além de loader e toast. Os recursos novos da casca foram conferidos por captura de tela e por compilação dos apps de vitrine, ainda não por uso em um app real.

### #100 — 5/6 editor, usuário final, documentação e IA ✅ (PR #106, mergeado em `staging`, `21.10.0-next.30`)
- [x] Mockup do editor aprovado (`docs/mockups/theme-editor.html`)
- [x] Editor visual de tema (`.enableThemeEditor()`): árvore das três camadas, busca, controles por tipo, inspetor, contraste, paleta, diff, desfazer, presets, importar e exportar (TS, JSON, DTCG, CSS), rascunho e gravação no arquivo de tema
- [x] Tema de usuário final (`.enableEndUserTheme({ tokens, claim, store })`)
- [x] Documentação: contrato, receitas, política de versão dos tokens, catálogo gerado; seção no `AGENTS.md`
- [x] Material para IA no pacote do kit: `AI.md`, `llms.txt`, `tokens.json`, `theme.schema.json`, `migration-map.json`
- [x] CLI `smz-theme migrate` e `apply`; avisos em desenvolvimento (variáveis legadas, seletores internos sobrescritos, contraste)
- [x] Padrões de botão de diálogo pelo tema (`defaults.dialog`); `app-configurator` depreciado
- [x] Teste de aceite: um agente só com o pacote publicado montou um tema de marca e gerou o CSS; 11 das 12 lacunas que ele apontou no `AI.md` foram fechadas

Limites conhecidos, registrados na PR: a escolha do usuário final só vale depois da inicialização do app; o tema de usuário final não deriva hover, pressionado e contraste da cor escolhida; `smz-theme apply` descarta comentários do arquivo de tema; mensagens do CLI só em português; alguns detalhes do mockup não foram feitos (xadrez no swatch, selos de contraste no cartão do token).

### #101 — 6/6 validação no consumidor e release ✅ (PRs #107 a #115 em `staging`, #116 em `main`, `21.10.0` em `latest`)
- [x] Primeiro app consumidor: `theme.css`, folha de sobrescritas e `legacy-layout.scss` trocados por um arquivo de tema; casca `new-athena` trocada por `<app-layout>`. Validação concluída: sem CSS do app sobre partes internas das libs, 29 verificações funcionais passam
- [x] Segundo app consumidor (menu horizontal de oito grupos, raiz de 14px): validação concluída na `next.38`; 546 pares de telas comparados, corpo das páginas idêntico em 80 de 91 telas a 1200px, sem contorno no app
- [x] Correções que voltaram para a lib: oito versões (`next.31` a `next.38`), todas com CI verde ([resultados no #101](https://github.com/smarza/ng-smz/issues/101))
- [x] Release estável: PR #116 (`staging` em `main`); `@ngx-smz/ui-kit`, `@ngx-smz/core` e `@ngx-smz/layout` `21.10.0` publicados em `latest`; os dois apps consumidores avisados
- [x] Fechamento da épica

Ficaram para depois, sem bloquear (mantidos como estavam na `21.10.0`): contraste do verde de sucesso (3,30:1 com texto branco), dock sem equivalente na casca nova, largura da lista "itens por página" do paginador, entrada do `smz-access` e do seletor de unidade na galeria.
