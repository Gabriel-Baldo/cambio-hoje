import { describe, expect, it } from 'vitest';
import { buscarCotacoes } from '../services/cotacoes.js';

function fetchFalso({ usd = '5', eur = '6', btc = 500000, status = 200 } = {}) {
  const chamadas = [];
  const fetcher = async (url, opcoes) => {
    chamadas.push({ url, opcoes });
    const respostas = {
      'sgs.1/': [{ data: '03/12/2026', valor: usd }],
      'sgs.21619/': [{ data: '03/12/2026', valor: eur }],
      coingecko: { bitcoin: { brl: btc } },
    };
    const trecho = Object.keys(respostas).find((parte) => url.includes(parte));
    if (!trecho) throw new Error(`url inesperada: ${url}`);
    const corpo = respostas[trecho];
    return { ok: status === 200, status, json: async () => corpo };
  };
  return { fetcher, chamadas };
}

describe('buscarCotacoes', () => {
  it('junta BCB e CoinGecko em taxas por BRL e devolve a data', async () => {
    const { fetcher, chamadas } = fetchFalso();
    const sinal = new AbortController().signal;
    const resultado = await buscarCotacoes({ fetcher, signal: sinal });
    expect(resultado).toEqual({ taxas: { BRL: 1, USD: 5, EUR: 6, BTC: 500000 }, data: '03/12/2026' });
    expect(chamadas).toHaveLength(3);
    expect(chamadas.every((chamada) => chamada.opcoes.signal === sinal)).toBe(true);
  });

  it('lança em HTTP de erro', async () => {
    await expect(buscarCotacoes({ fetcher: fetchFalso({ status: 500 }).fetcher })).rejects.toThrow('HTTP 500');
  });

  it.each([['usd', 'abc'], ['usd', '1e999'], ['eur', '0'], ['btc', null], ['btc', -1], ['btc', Infinity], ['btc', '5']])(
    'lança quando %s vem inválido (%s)',
    async (campo, valor) => {
      const { fetcher } = fetchFalso({ [campo]: valor });
      await expect(buscarCotacoes({ fetcher })).rejects.toThrow('cotação inválida');
    },
  );

  it('propaga o abort do fetch', async () => {
    const fetcher = async () => {
      throw new DOMException('aborted', 'AbortError');
    };
    await expect(buscarCotacoes({ fetcher })).rejects.toThrow('aborted');
  });
});
