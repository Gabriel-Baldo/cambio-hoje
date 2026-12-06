import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ArmazemContext } from '../context/ArmazemContext.jsx';
import { useCotacoes } from '../hooks/useCotacoes.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useVisitas } from '../hooks/useVisitas.js';
import { TAXAS_FALSAS, criarStorageFalso } from './ambiente.jsx';

function comStorage(storage) {
  const obterStorage = () => storage;
  return function Envoltorio({ children }) {
    return <ArmazemContext.Provider value={obterStorage}>{children}</ArmazemContext.Provider>;
  };
}

describe('useVisitas', () => {
  it('conta uma única visita por montagem mesmo em StrictMode e grava o número', () => {
    const storage = criarStorageFalso({ 'ch-visitas': '5' });
    const { result } = renderHook(() => useVisitas(), { wrapper: comStorage(storage) });
    expect(result.current).toEqual({ numero: 6, gravou: true });
    expect(storage.dados['ch-visitas']).toBe('6');
  });

  it.each([['"abc"'], ['-5'], ['3.7'], ['{{{']])('contador %s no storage recomeça do zero', (bruto) => {
    const storage = criarStorageFalso({ 'ch-visitas': bruto });
    const { result } = renderHook(() => useVisitas(), { wrapper: comStorage(storage) });
    expect(result.current.numero).toBe(1);
  });

  it('storage que lança: não derruba e não marca como gravado', () => {
    const bloqueado = {
      getItem() {
        throw new DOMException('blocked', 'SecurityError');
      },
      setItem() {
        throw new DOMException('blocked', 'SecurityError');
      },
    };
    const { result } = renderHook(() => useVisitas(), { wrapper: comStorage(bloqueado) });
    expect(result.current.gravou).toBe(false);
  });
});

describe('useLocalStorage', () => {
  it('relê o valor gravado ao remontar (persistência, não só memória)', () => {
    const storage = criarStorageFalso();
    const wrapper = comStorage(storage);
    const primeiro = renderHook(() => useLocalStorage('k', []), { wrapper });
    act(() => primeiro.result.current[1]([1, 2]));
    primeiro.unmount();
    const segundo = renderHook(() => useLocalStorage('k', []), { wrapper });
    expect(segundo.result.current[0]).toEqual([1, 2]);
  });

  it('aplica o saneamento ao ler dado inválido', () => {
    const storage = criarStorageFalso({ k: '[1,"x",2]' });
    const sanear = (lista) => lista.filter((item) => typeof item === 'number');
    const { result } = renderHook(() => useLocalStorage('k', [], sanear), { wrapper: comStorage(storage) });
    expect(result.current[0]).toEqual([1, 2]);
  });
});

describe('useCotacoes', () => {
  it('fica pronto quando a busca resolve', async () => {
    const buscar = vi.fn().mockResolvedValue(TAXAS_FALSAS);
    const { result } = renderHook(() => useCotacoes(buscar));
    expect(result.current.status).toBe('carregando');
    await waitFor(() => expect(result.current.status).toBe('pronto'));
    expect(result.current.taxas.USD).toBe(5);
  });

  it('vai para erro quando a busca falha e mantém as taxas anteriores', async () => {
    const buscar = vi.fn().mockRejectedValue(new Error('rede'));
    const { result } = renderHook(() => useCotacoes(buscar));
    await waitFor(() => expect(result.current.status).toBe('erro'));
    expect(result.current.taxas).toEqual({ BRL: 1 });
  });

  it('aborta a busca ao desmontar e não vira erro por causa do abort', async () => {
    const sinais = [];
    const buscar = vi.fn(
      ({ signal }) =>
        new Promise((_, rejeitar) => {
          sinais.push(signal);
          signal.addEventListener('abort', () => rejeitar(new DOMException('aborted', 'AbortError')));
        }),
    );
    const { result, unmount } = renderHook(() => useCotacoes(buscar));
    unmount();
    expect(sinais.every((sinal) => sinal.aborted)).toBe(true);
    await Promise.resolve();
    expect(result.current.status).toBe('carregando');
  });

  it('em StrictMode aborta a primeira busca e usa o resultado da segunda', async () => {
    const sinais = [];
    const buscar = vi.fn(
      ({ signal }) =>
        new Promise((resolver, rejeitar) => {
          sinais.push(signal);
          signal.addEventListener('abort', () => rejeitar(new DOMException('aborted', 'AbortError')));
          resolver(TAXAS_FALSAS);
        }),
    );
    const { result } = renderHook(() => useCotacoes(buscar));
    await waitFor(() => expect(result.current.status).toBe('pronto'));
    expect(buscar).toHaveBeenCalledTimes(2);
    expect(sinais[0].aborted).toBe(true);
    expect(sinais[1].aborted).toBe(false);
  });
});
