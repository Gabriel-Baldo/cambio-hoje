import { CODIGOS } from '../config/moedas.js';
import { PREFERENCIAS_INICIAIS } from '../config/app.js';
import { parseValor } from './conversao.js';
import { escolherValido } from './validacao.js';

const ehCodigo = (codigo) => CODIGOS.includes(codigo);
const ehValorTexto = (valor) => typeof valor === 'string' && parseValor(valor) !== null;

export function sanearPreferencias(salvas) {
  return {
    valor: escolherValido(salvas.valor, ehValorTexto, PREFERENCIAS_INICIAIS.valor),
    de: escolherValido(salvas.de, ehCodigo, PREFERENCIAS_INICIAIS.de),
    para: escolherValido(salvas.para, ehCodigo, PREFERENCIAS_INICIAIS.para),
  };
}
