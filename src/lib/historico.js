import { CODIGOS } from '../config/moedas.js';
import { LIMITE_HISTORICO } from '../config/app.js';
import { ehNumeroFinito, ehObjeto } from './validacao.js';

export function entradaHistoricoValida(item, codigos = CODIGOS) {
  return (
    ehObjeto(item) &&
    ehNumeroFinito(item.valor) &&
    ehNumeroFinito(item.resultado) &&
    codigos.includes(item.de) &&
    codigos.includes(item.para) &&
    typeof item.data === 'string' &&
    !Number.isNaN(Date.parse(item.data))
  );
}

export function sanearHistorico(lista, limite = LIMITE_HISTORICO) {
  return lista.filter((item) => entradaHistoricoValida(item)).slice(0, limite);
}

function chaveConversao(item) {
  return [item.valor, item.de, item.para, item.resultado].join('|');
}

export function adicionarAoHistorico(lista, conversao, data, limite = LIMITE_HISTORICO) {
  const [recente] = lista;
  if (recente && chaveConversao(recente) === chaveConversao(conversao)) return lista;
  const item = {
    valor: conversao.valor,
    de: conversao.de,
    para: conversao.para,
    resultado: conversao.resultado,
    data,
  };
  return [item].concat(lista).slice(0, limite);
}
