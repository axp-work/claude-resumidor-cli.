// Resumidor de textos via linha de comando, usando a API da Anthropic (Claude)
//
// Como usar:
//   node index.js "Cole aqui um texto longo para ser resumido..."
//
// Ou passando um arquivo de texto:
//   node index.js --file caminho/do/arquivo.txt

import "dotenv/config";
import { readFileSync } from "node:fs";

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-5-20250929"; // modelo usado na chamada da API

async function resumirTexto(texto) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY não encontrada. Copie .env.example para .env e adicione sua chave."
    );
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `Resuma o texto abaixo em no máximo 3 frases, em português, mantendo os pontos mais importantes:\n\n${texto}`,
        },
      ],
    }),
  });

  if (!response.ok) {
    const erro = await response.text();
    throw new Error(`Erro na API (${response.status}): ${erro}`);
  }

  const data = await response.json();

  // A resposta pode vir em múltiplos blocos de conteúdo; concatenamos os blocos de texto
  const resumo = data.content
    .filter((bloco) => bloco.type === "text")
    .map((bloco) => bloco.text)
    .join("\n");

  return resumo;
}

function lerEntradaDaLinhaDeComando() {
  const args = process.argv.slice(2);

  if (args[0] === "--file") {
    const caminho = args[1];
    if (!caminho) {
      throw new Error("Uso: node index.js --file caminho/do/arquivo.txt");
    }
    return readFileSync(caminho, "utf-8");
  }

  const texto = args.join(" ");
  if (!texto) {
    throw new Error(
      'Uso: node index.js "seu texto aqui"\n   ou: node index.js --file arquivo.txt'
    );
  }
  return texto;
}

async function main() {
  try {
    const texto = lerEntradaDaLinhaDeComando();
    console.log("Gerando resumo...\n");
    const resumo = await resumirTexto(texto);
    console.log("Resumo:\n");
    console.log(resumo);
  } catch (erro) {
    console.error("Erro:", erro.message);
    process.exit(1);
  }
}

main();
