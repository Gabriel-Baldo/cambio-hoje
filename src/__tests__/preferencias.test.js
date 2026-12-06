import { describe, expect, it } from 'vitest';
import { PREFERENCIAS_INICIAIS } from '../config/app.js';
import { sanearPreferencias } from '../lib/preferencias.js';

describe('sanearPreferencias', () => {
  it('mantém preferências válidas', () => {
    const salvas = { valor: '250', de: 'EUR', para: 'BTC' };
    expect(sanearPreferencias(salvas)).toEqual(salvas);
  });

  it('substitui cada campo inválido pelo padrão', () => {
    expect(sanearPreferencias({})).toEqual(PREFERENCIAS_INICIAIS);
    expect(sanearPreferencias({ valor: 'abc', de: 'XXX', para: 'EUR' })).toEqual({
      ...PREFERENCIAS_INICIAIS,
      para: 'EUR',
    });
    expect(sanearPreferencias({ valor: 10, de: 5, para: null })).toEqual(PREFERENCIAS_INICIAIS);
  });
});
