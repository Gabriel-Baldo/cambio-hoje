import { describe, expect, it } from 'vitest';
import { alternarFavorita, sanearFavoritas, separarFavoritas } from '../lib/favoritas.js';

describe('alternarFavorita', () => {
  it('adiciona quando não existe e remove quando existe, sem mutar', () => {
    const inicial = ['USD'];
    expect(alternarFavorita(inicial, 'BTC')).toEqual(['USD', 'BTC']);
    expect(alternarFavorita(inicial, 'USD')).toEqual([]);
    expect(inicial).toEqual(['USD']);
  });
});

describe('separarFavoritas', () => {
  const moedas = [{ codigo: 'BRL' }, { codigo: 'USD' }, { codigo: 'EUR' }];

  it('mantém a ordem das moedas e não duplica', () => {
    const { favoritas, outras } = separarFavoritas(moedas, ['EUR', 'BRL']);
    expect(favoritas.map((m) => m.codigo)).toEqual(['BRL', 'EUR']);
    expect(outras.map((m) => m.codigo)).toEqual(['USD']);
  });
});

describe('sanearFavoritas', () => {
  it('descarta códigos desconhecidos', () => {
    expect(sanearFavoritas(['XXX', 'USD'], ['BRL', 'USD'])).toEqual(['USD']);
  });
});
