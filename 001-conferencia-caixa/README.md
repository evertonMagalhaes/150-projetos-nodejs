# 001 — Conferência de Caixa em Centavos

Validador determinístico de lançamentos de caixa em Node.js puro. Recebe um lote de entradas e saídas em centavos, rejeita registros inconsistentes ou duplicados e retorna o total de movimentos válidos e o saldo líquido.

## Decisões de engenharia

- **Precisão financeira:** valores representados como inteiros em centavos e validados com `Number.isSafeInteger`, evitando imprecisões de ponto flutuante (`0.1 + 0.2`) e estouro silencioso de limite numérico.
- **Detecção de duplicatas em O(1):** uso de `Set` combinado com `.trim()` para normalizar identificadores e barrar IDs repetidos (ex.: `"A"` e `" A "`).
- **Guardrails explícitos:** rejeição imediata de tipos desconhecidos, valores menores ou iguais a zero e entradas malformadas, impedindo falhas silenciosas no cálculo do saldo.
- **Isolamento de domínio e CLI:** regra pura exportada (`conferir`) separada do adaptador de terminal via `import.meta.url`, permitindo testes unitários em memória sem I/O de disco.

## Stack e ambiente

- **Runtime:** Node.js `v24.20.0` (ES Modules `.mjs`)
- **Dependências externas:** nenhuma (uso exclusivo de `node:fs/promises`, `node:url`, `node:test` e `node:assert/strict`)

## Estrutura

```text
001-conferencia-caixa/
├── amostra.json   # Lote de exemplo para execução local
├── app.mjs        # Regra determinística (conferir) + adaptador CLI
├── app.test.mjs   # Suíte com 7 testes unitários nativos
└── README.md
```

## Como executar

A partir da pasta `001-conferencia-caixa`:

```bash
# Executar a conferência sobre o arquivo de amostra
node app.mjs amostra.json
```

Saída esperada:

```json
{"movimentos":2,"saldoCentavos":3210}
```

## Como rodar os testes

```bash
node --test app.test.mjs
```

Resultado validado: **7/7 testes aprovados** (lote misto, lote vazio, saldo negativo, duplicata com espaços, fração de centavo, tipo desconhecido e transbordamento numérico).
