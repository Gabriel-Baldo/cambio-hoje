import { describe, expect, it } from 'vitest';
import { criarArmazem } from '../services/armazem.js';

function storageFalso(inicial = {}) {
  const dados = { ...inicial };
  return {
    dados,
    getItem: (chave) => dados[chave] ?? null,
    setItem: (chave, valor) => {
      dados[chave] = String(valor);
    },
  };
}

const storageBloqueado = {
  getItem() {
    throw new DOMException('blocked', 'SecurityError');
  },
  setItem() {
    throw new DOMException('blocked', 'SecurityError');
  },
};

const localStorageQueLanca = () => {
  throw new DOMException('blocked', 'SecurityError');
};

describe('criarArmazem', () => {
  it('o próprio acesso ao localStorage lançando (getter bloqueado) não derruba', () => {
    const armazem = criarArmazem('k', [], localStorageQueLanca);
    expect(armazem.ler()).toEqual([]);
    expect(armazem.gravar([1])).toBe(false);
  });

  it('devolve o valor inicial quando a chave não existe', () => {
    expect(criarArmazem('k', [], () => storageFalso()).ler()).toEqual([]);
  });

  it('grava e relê (persistência real, não só memória)', () => {
    const storage = storageFalso();
    expect(criarArmazem('k', [], () => storage).gravar([1, 2])).toBe(true);
    expect(criarArmazem('k', [], () => storage).ler()).toEqual([1, 2]);
  });

  it('lê o número gravado como string pelo contador antigo', () => {
    expect(criarArmazem('v', 0, () => storageFalso({ v: '5' })).ler()).toBe(5);
  });

  it.each([['{{{'], ['null'], ['{}'], ['"x"'], ['5']])('JSON %s para lista cai no inicial', (bruto) => {
    expect(criarArmazem('k', [], () => storageFalso({ k: bruto })).ler()).toEqual([]);
  });

  it('lista no lugar de objeto cai no inicial', () => {
    expect(criarArmazem('k', {}, () => storageFalso({ k: '[]' })).ler()).toEqual({});
  });

  it('cada leitura do padrão é uma cópia nova', () => {
    const armazem = criarArmazem('k', [], () => storageFalso());
    armazem.ler().push(1);
    expect(armazem.ler()).toEqual([]);
  });

  it('storage bloqueado não lança: lê o inicial e grava false', () => {
    const armazem = criarArmazem('k', 0, () => storageBloqueado);
    expect(armazem.ler()).toBe(0);
    expect(armazem.gravar(1)).toBe(false);
  });
});
