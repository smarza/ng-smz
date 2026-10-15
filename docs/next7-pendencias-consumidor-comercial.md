# Pendências para `21.9.0-next.7` (apenas o que ainda falta)

Validação do Comercial (`Varejo_2026/Front/Comercial`, branch `migracao-sem-primeng`) com `21.9.0-next.6`. Build de dev e produção e lint passam; sem erros de console nas telas testadas.

**Resolvido na next.6 (confirmado e contornos removidos do app):** `ui-date-picker` com string/ISO (Nascimento volta a aparecer em funcionário/arquiteto); coluna ordenada, zebra e tamanho `sm` da `smz-ui-table`; botão e painel do filtro de coluna; `ui-select-button` segmentado; `ui-card` sem borda; botão só-ícone; rodapé de dialog; menu de linha (next.5).

## Abertos

| # | Sev. | Componente | Problema | Reprodução | Contorno atual no app |
|---|---|---|---|---|---|
| 1 | P2 | `ui-paginator` | Mostra a página "1" quando há 0 registros (`Mostrando 0 a 0 de 0`); o Prime não renderizava páginas. Reconfirmado na next.6. | Dashboard → qualquer card sem dados | nenhum — **next.7**: `links()` vazio com 0 registros; não consegui reproduzir (tabela vazia/filtrada não renderiza páginas) — enviar o builder da tabela do Dashboard. |
| 2 | P2 | `smz-ui-table` (ícones) | Sort/filtro com Font Awesome sólido; Prime usava SVGs finos (`sort-alt`, `filter`) | qualquer tabela | máscaras CSS em `_ui-kit-compat-icons.scss` (mantidas) — Sem ação na lib (decisão: manter FA). |
| 3 | P3 | `ui-paginator` | Botões 28px quadrados vs 35px redondos do Aura | qualquer tabela paginada | `.smz-paginator` no compat (mantido) — **next.7**: botões redondos com altura `control-lg`. |
| 4 | P3 | `smzInputText`/`smzTextarea` | Padding horizontal 1rem vs .625rem do Aura. Pode ser ajustado só por token (`--smz-control-px`), ver `docs/guia-tema-tokens-e-primeflex.md`; hoje o app usa CSS `!important` | formulários | CSS no compat (mantido) — **next.7**: token `--smz-input-px` (padrão = `--smz-control-px`) só para campos; ver guia. |
| 5 | P3 | `smzButton` outlined/sm | "RESTRINGIR/ATUALIZAR" ~10px mais largos que no Aura | Detalhe do cliente | — — Sem ação (token `--smz-control-px-sm`). |
| 6 | P3 | `ui-select` | Chevron/padding maiores que no Aura | formulários de detalhe | — — **next.7**: padding do `ui-select` segue `--smz-input-px`. |
| 7 | P3 | layout (menu superior) | Itens ~6px mais largos; chevron do submenu ("Corporativos") não alinhado à direita | menu Sistema → Corporativos | — — Sem ação (layout). |
| 8 | P3 | foco de campos | `ring-2` vs borda 1px primary | todos os campos | CSS no compat (mantido) — **next.7**: foco = borda `--smz-color-focus` + anel de 1px. |
| 9 | P3 | `ui-menu` (popup) | Largura mínima 12rem; o app tinha `.p-menu { width: 28em }` | menus de linha | CSS no compat (mantido) — Sem ação (app). |
| 10 | P3 | `ui-multi-select` | Painel de colunas mais estreito e item selecionado sem destaque (Aura: fundo primary-50) | "N colunas visíveis" | — — **next.7**: item selecionado com fundo primary/10. |

## Não coberto na validação
Gravação (salvar/editar/excluir efetivos), upload, exportação, PDF, mobile, modo escuro, detalhe de pedido de venda.
