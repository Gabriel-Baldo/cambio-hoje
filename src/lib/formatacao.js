import { LOCALE } from '../config/app.js';
import { MOEDAS_POR_CODIGO } from '../config/moedas.js';

const CASAS_CRIPTO = 8;

const FORMATADORES = {
  fiat: (valor, codigo) =>
    new Intl.NumberFormat(LOCALE, { style: 'currency', currency: codigo }).format(valor),
  cripto: (valor, codigo) => `${valor.toFixed(CASAS_CRIPTO)} ${codigo}`,
};

export function formatarMoeda(valor, codigo) {
  return FORMATADORES[MOEDAS_POR_CODIGO[codigo].tipo](valor, codigo);
}

export function formatarData(iso) {
  return new Date(iso).toLocaleString(LOCALE);
}
