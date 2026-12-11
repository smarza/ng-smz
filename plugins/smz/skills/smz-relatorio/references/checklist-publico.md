# Checklist do issue público

O repositório `smarza/ng-smz` é público. Tudo o que vai no relatório fica visível e indexado, e pode permanecer em cópias mesmo depois de apagado. Confira cada item antes de gravar o arquivo.

## Não pode ir

- E-mail, telefone, CPF, CNPJ ou outro dado de pessoa. O desenvolvedor é identificado pelo nome do git e pelo login do GitHub, nada mais.
- Senha, token, chave de API, cookie, cabeçalho `Authorization`, string de conexão, conteúdo de `.env` ou de `environment*.ts`.
- URL interna: intranet, ambientes de homologação ou produção, IP, nome de servidor.
- Dado real de cliente, usuário ou negócio, inclusive em captura de tela, resposta de API colada ou mensagem de erro.
- Código proprietário além do trecho mínimo de reprodução. Regra de negócio não entra.
- Nome do cliente final, de contrato ou de projeto, se a pessoa não autorizou.

## Como trocar

| Encontrou | Troque por |
|---|---|
| Nome de entidade do domínio | `Item`, `Pedido A`, `usuario1` |
| URL do ambiente | `https://app.exemplo.com/rota` |
| Resposta de API | objeto mínimo com os mesmos tipos e valores inventados |
| Caminho com nome de cliente | `src/app/features/<feature>/…` |
| Pilha de erro | mantenha os quadros de `@ngx-smz/*` e de `@angular/*`; resuma os do app |

## Precisa estar

- Título com o pacote entre colchetes e o sintoma observável.
- Versões instaladas, lidas de `node_modules`.
- Caso de uso preenchido com as palavras da pessoa.
- Esperado e obtido, com medição ou texto exato do erro.
- Reprodução que alguém de fora consegue seguir.
- Contorno atual e impacto, mesmo que "nenhum".
- Veredito, confiança e o que não foi verificado.
- Bloco `smz-report:v1` na última linha.

## Imagens

O envio pelo `gh` leva só texto. Descreva o que a imagem mostraria e traga os números. Se a imagem for indispensável, a pessoa a anexa pelo navegador depois de criado o issue, conferindo antes que ela não mostra dado real.
