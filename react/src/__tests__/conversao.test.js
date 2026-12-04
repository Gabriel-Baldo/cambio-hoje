import { describe, expect, it } from 'vitest';
import { calcular, converter, parseValor } from '../lib/conversao.js';
import { formatarMoeda } from '../lib/formatacao.js';

const PRONTAS = { status: 'pronto', taxas: { BRL: 1, USD: 5, EUR: 6, BTC: 500000 }, data: '01/01/2026' };
const entrada = (valor, de, para) => ({ valor, de, para });

describe('parseValor', () => {
  it.each([
    ['10', 10],
    ['10,5', 10.5],
    ['0', 0],
    ['-1', null],
    ['abc', null],
    ['', null],
    ['   ', null],
    ['12abc', null],
    ['1e999', null],
    ['-0,5', null],
    [' 7 ', 7],
  ])('%s -> %s', (bruto, esperado) => {
    expect(parseValor(bruto)).toBe(esperado);
  });
});

describe('converter', () => {
  it('converte pela taxa em BRL', () => {
    expect(converter(10, 'USD', 'BRL', PRONTAS.taxas)).toBe(50);
    expect(converter(60, 'BRL', 'EUR', PRONTAS.taxas)).toBe(10);
    expect(converter(1, 'BTC', 'USD', PRONTAS.taxas)).toBe(100000);
  });
});

describe('calcular', () => {
  it('valor inválido vem antes do estado das cotações', () => {
    expect(calcular(entrada('x', 'BRL', 'USD'), { status: 'erro' })).toEqual({ estado: 'invalido' });
  });

  it.each(['carregando', 'erro'])('repassa o estado %s', (status) => {
    expect(calcular(entrada('10', 'BRL', 'USD'), { status })).toEqual({ estado: status });
  });

  it('calcula resultado e taxa quando pronto', () => {
    expect(calcular(entrada('10', 'USD', 'BRL'), PRONTAS)).toEqual({
      estado: 'ok',
      valor: 10,
      de: 'USD',
      para: 'BRL',
      resultado: 50,
      taxa: 5,
    });
  });
});

describe('formatarMoeda', () => {
  it('cripto usa 8 casas e o código', () => {
    expect(formatarMoeda(0.5, 'BTC')).toBe('0.50000000 BTC');
  });

  it('fiat usa Intl em pt-BR', () => {
    expect(formatarMoeda(1234.5, 'BRL')).toContain('1.234,50');
  });
});
