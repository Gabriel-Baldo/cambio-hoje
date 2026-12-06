import { BCB_SERIES, BCB_URL, GECKO } from '../config/fontes.js';
import { MOEDA_BASE } from '../config/moedas.js';

export async function buscarJSON(url, { signal, fetcher = fetch } = {}) {
  const resposta = await fetcher(url, { signal });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return resposta.json();
}

function urlSerieBcb(serie) {
  return `${BCB_URL}${serie}/dados/ultimos/1?formato=json`;
}

export async function buscarCotacoes(opcoes = {}) {
  const series = Object.entries(BCB_SERIES);
  const [bcb, gecko] = await Promise.all([
    Promise.all(series.map(([, serie]) => buscarJSON(urlSerieBcb(serie), opcoes))),
    buscarJSON(GECKO.url, opcoes),
  ]);
  const taxas = { [MOEDA_BASE]: 1 };
  series.forEach(([codigo], indice) => {
    taxas[codigo] = parseFloat(bcb[indice][0].valor);
  });
  taxas[GECKO.moeda] = gecko?.[GECKO.id]?.brl;
  const invalida = Object.values(taxas).some((taxa) => !(Number.isFinite(taxa) && taxa > 0));
  if (invalida) throw new Error('cotação inválida');
  return { taxas, data: bcb[0][0].data };
}
