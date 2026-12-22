import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function conferir(lote) {
  if (!Array.isArray(lote)) throw new Error('Esperada uma lista de lançamentos');

  const vistos = new Set();
  let saldo = 0;

  for (const item of lote) {
    if (!item || typeof item.id !== 'string' || !item.id.trim()) {
      throw new Error('Identificador ausente');
    }

    const id = item.id.trim();
    if (vistos.has(id)) throw new Error('Identificador repetido: ' + id);
    vistos.add(id);

    if (!['entrada', 'saida'].includes(item.tipo)) {
      throw new Error('Tipo desconhecido em ' + id);
    }

    if (!Number.isSafeInteger(item.centavos) || item.centavos <= 0) {
      throw new Error('Valor inválido em ' + id);
    }

    saldo += item.tipo === 'entrada' ? item.centavos : -item.centavos;

    if (!Number.isSafeInteger(saldo)) {
      throw new Error('Saldo excedeu o limite');
    }
  }

  return { movimentos: vistos.size, saldoCentavos: saldo };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const dados = await readFile(process.argv[2] ?? 'amostra.json', 'utf8');
    console.log(JSON.stringify(conferir(JSON.parse(dados))));
  } catch (erro) {
    console.error(erro.message);
    process.exitCode = 1;
  }
}
