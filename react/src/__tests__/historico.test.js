import { describe, expect, it } from 'vitest';
import { adicionarAoHistorico, entradaHistoricoValida, sanearHistorico } from '../lib/historico.js';

const conversao = (valor, resultado = valor * 2) => ({ valor, de: 'BRL', para: 'USD', resultado, estado: 'ok', taxa: 2 });
const DATA = '2026-12-04T10:00:00.000Z';

describe('adicionarAoHistorico', () => {
  it('coloca o mais recente primeiro e só guarda os campos do item', () => {
    const lista = adicionarAoHistorico(adicionarAoHistorico([], conversao(1), DATA), conversao(2), DATA);
    expect(lista.map((item) => item.valor)).toEqual([2, 1]);
    expect(Object.keys(lista[0]).sort()).toEqual(['data', 'de', 'para', 'resultado', 'valor']);
  });

  it('não duplica a conversão idêntica à mais recente e devolve a mesma lista', () => {
    const lista = adicionarAoHistorico([], conversao(1), DATA);
    expect(adicionarAoHistorico(lista, conversao(1), '2026-12-05T10:00:00.000Z')).toBe(lista);
  });

  it('aceita a mesma conversão se não for a mais recente', () => {
    let lista = adicionarAoHistorico([], conversao(1), DATA);
    lista = adicionarAoHistorico(lista, conversao(2), DATA);
    expect(adicionarAoHistorico(lista, conversao(1), DATA)).toHaveLength(3);
  });

  it('o mesmo valor com resultado diferente (cotação mudou) é novo item', () => {
    const lista = adicionarAoHistorico([], conversao(1, 5), DATA);
    expect(adicionarAoHistorico(lista, conversao(1, 6), DATA)).toHaveLength(2);
  });

  it('corta no limite', () => {
    const lista = Array.from({ length: 12 }, (_, i) => i + 1).reduce(
      (acc, valor) => adicionarAoHistorico(acc, conversao(valor), DATA, 10),
      [],
    );
    expect(lista).toHaveLength(10);
    expect(lista[0].valor).toBe(12);
    expect(lista[9].valor).toBe(3);
  });
});

describe('entradaHistoricoValida e sanearHistorico', () => {
  const boa = { valor: 7, de: 'USD', para: 'EUR', resultado: 6.5, data: DATA };

  it.each([
    [null],
    [5],
    [{ ...boa, valor: '1' }],
    [{ ...boa, resultado: NaN }],
    [{ ...boa, de: 'XXX' }],
    [{ ...boa, para: '<img src=x>' }],
    [{ ...boa, data: 'lixo' }],
    [{ ...boa, data: 10 }],
  ])('rejeita %j', (item) => {
    expect(entradaHistoricoValida(item)).toBe(false);
  });

  it('aceita item válido e sanear descarta o resto e respeita o limite', () => {
    expect(entradaHistoricoValida(boa)).toBe(true);
    expect(sanearHistorico([null, boa, { ...boa, de: 'XXX' }, boa, boa], 2)).toEqual([boa, boa]);
  });
});
