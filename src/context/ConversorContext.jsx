import { createContext, useContext } from 'react';
import { CHAVES, PREFERENCIAS_INICIAIS } from '../config/app.js';
import { CODIGOS } from '../config/moedas.js';
import { useCotacoes } from '../hooks/useCotacoes.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { calcular } from '../lib/conversao.js';
import { alternarFavorita, sanearFavoritas } from '../lib/favoritas.js';
import { adicionarAoHistorico, sanearHistorico } from '../lib/historico.js';
import { sanearPreferencias } from '../lib/preferencias.js';

const ConversorContext = createContext(null);

const HISTORICO_INICIAL = [];
const FAVORITAS_INICIAIS = [];

const sanearListaFavoritas = (lista) => sanearFavoritas(lista, CODIGOS);

export function ConversorProvider({ children, buscar }) {
  const cotacoes = useCotacoes(buscar);
  const [entrada, setEntrada] = useLocalStorage(
    CHAVES.preferencias,
    PREFERENCIAS_INICIAIS,
    sanearPreferencias,
  );
  const [favoritas, setFavoritas] = useLocalStorage(
    CHAVES.favoritas,
    FAVORITAS_INICIAIS,
    sanearListaFavoritas,
  );
  const [historico, setHistorico] = useLocalStorage(
    CHAVES.historico,
    HISTORICO_INICIAL,
    sanearHistorico,
  );

  const conversao = calcular(entrada, cotacoes);

  const acoes = {
    alterarEntrada: (campo, valor) => setEntrada((anterior) => ({ ...anterior, [campo]: valor })),
    carregarItem: (item) => setEntrada({ valor: String(item.valor), de: item.de, para: item.para }),
    alternarFavorita: (codigo) => setFavoritas((lista) => alternarFavorita(lista, codigo)),
    registrar: () => {
      if (conversao.estado !== 'ok') return;
      setHistorico((lista) => adicionarAoHistorico(lista, conversao, new Date().toISOString()));
    },
    limparHistorico: () => setHistorico(HISTORICO_INICIAL),
  };

  const valor = { cotacoes, entrada, favoritas, historico, conversao, ...acoes };

  return <ConversorContext.Provider value={valor}>{children}</ConversorContext.Provider>;
}

export function useConversor() {
  return useContext(ConversorContext);
}
