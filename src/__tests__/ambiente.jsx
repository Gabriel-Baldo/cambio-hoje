import { MemoryRouter } from 'react-router-dom';
import { ArmazemContext } from '../context/ArmazemContext.jsx';
import { ConversorProvider } from '../context/ConversorContext.jsx';

export const TAXAS_FALSAS = {
  taxas: { BRL: 1, USD: 5, EUR: 6, BTC: 500000 },
  data: '03/12/2026',
};

export function criarStorageFalso(inicial = {}) {
  const dados = { ...inicial };
  return {
    dados,
    getItem: (chave) => dados[chave] ?? null,
    setItem: (chave, valor) => {
      dados[chave] = String(valor);
    },
  };
}

export function criarEnvoltorio({ storage, buscar, rota = '/' }) {
  const obterStorage = () => storage;
  return function Envoltorio({ children }) {
    return (
      <ArmazemContext.Provider value={obterStorage}>
        <MemoryRouter initialEntries={[rota]}>
          <ConversorProvider buscar={buscar}>{children}</ConversorProvider>
        </MemoryRouter>
      </ArmazemContext.Provider>
    );
  };
}
