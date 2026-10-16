# Pendências para `21.9.0-next.8` (apenas o que ainda falta)

Validação do Comercial com `21.9.0-next.7`: build de dev e produção e lint passam; sem erros de console; verificação funcional (ordenar, filtrar, paginar, busca, dialogs, menu de linha → detalhes de cliente/arquiteto/funcionário/loja, edição de linha) igual ao app original.

**Resolvido na next.7 (confirmado, contornos removidos do app):** paginador sem links com 0 registros; `--smz-input-px` (padding dos campos; o app usa `--smz-input-px: .625rem` no `theme.css`); foco dos campos; destaque do item selecionado no `ui-multi-select`.

## Abertos (todos P3, polimento)

| # | Componente | Diferença vs. app original (Aura) | Contorno no app |
|---|---|---|---|
| 1 | `smzButton` só-ícone | Mede `--smz-control-h` (29px com os tokens do app); no Aura os botões "rounded" de linha/editar/apagar são 35×35 (círculo). Sugestão: token próprio (ex.: `--smz-icon-button-size`) | `button[smzButton].aspect-square` no compat (mantido) |
| 2 | `ui-paginator` | Botões ~28px (Aura 35px redondos) | — |
| 3 | `smz-ui-table` coluna ordenada | Cabeçalho ordenado usa a cor primary (20 184 166); o Aura usava primary-700 no texto e primary-50 no fundo | — |
| 4 | `smz-ui-table` tamanho `sm` | Linhas ~4px mais altas que no original | — |
| 5 | `smz-ui-table` ícones | Sort/filtro em Font Awesome sólido (Prime: SVG fino) | máscaras CSS `_ui-kit-compat-icons.scss` (mantidas) |
| 6 | `smzButton` secondary text | Cinza mais escuro que o do Aura (ícone da lixeira) | — |
| 7 | layout (menu superior) | Itens ~6px mais largos; chevron do submenu não alinhado à direita | — |
| 8 | `ui-menu` popup | Largura mínima 12rem (o app usa 28em) | `.cdk-overlay-pane > [role=menu]` no compat (mantido) |
| 9 | `smzButton` outlined/sm e `ui-select` | Botões ~10px mais largos e chevron/padding maiores que o Aura | — |

## Não coberto
Gravação efetiva (salvar/editar/excluir), upload, exportação, PDF, mobile, modo escuro, detalhe de pedido de venda.
