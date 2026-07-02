# Claude Resumidor CLI

Script simples em Node.js (JavaScript) que consome a API da Anthropic (Claude) para gerar resumos automáticos de textos, diretamente pelo terminal.

## Como funciona

O script recebe um texto (via argumento ou arquivo `.txt`), monta uma requisição HTTP para o endpoint `/v1/messages` da API da Anthropic, envia o texto pedindo um resumo de até 3 frases, e imprime a resposta no terminal.

## Pré-requisitos

- Node.js 18+ (usa `fetch` nativo)
- Uma chave de API da Anthropic ([console.anthropic.com](https://console.anthropic.com/settings/keys))

## Instalação

```bash
npm install
cp .env.example .env
# edite o .env e cole sua chave da API
```

## Uso

Resumir um texto direto:

```bash
node index.js "Cole aqui um texto longo que você quer resumir..."
```

Resumir o conteúdo de um arquivo:

```bash
node index.js --file exemplo.txt
```

## Exemplo de saída

```
Gerando resumo...

Resumo:

O texto discute os principais impactos da IA generativa no mercado de trabalho,
destacando ganhos de produtividade e a necessidade de requalificação profissional.
```

## Próximos passos (ideias de evolução)

- Adicionar suporte a resumo de múltiplos arquivos de uma vez
- Permitir escolher o tamanho do resumo via flag (`--frases 5`)
- Salvar o resumo em um arquivo de saída
- Migrar para TypeScript
