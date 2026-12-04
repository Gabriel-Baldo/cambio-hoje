import { useEffect, useState } from 'react';
import { MOEDA_BASE } from '../config/moedas.js';
import { buscarCotacoes } from '../services/cotacoes.js';

const ESTADO_INICIAL = { status: 'carregando', taxas: { [MOEDA_BASE]: 1 }, data: null };

export function useCotacoes(buscar = buscarCotacoes) {
  const [cotacoes, setCotacoes] = useState(ESTADO_INICIAL);

  useEffect(() => {
    const controle = new AbortController();
    buscar({ signal: controle.signal })
      .then((resultado) => setCotacoes({ status: 'pronto', ...resultado }))
      .catch(() => {
        if (controle.signal.aborted) return;
        setCotacoes((anterior) => ({ ...anterior, status: 'erro' }));
      });
    return () => controle.abort();
  }, [buscar]);

  return cotacoes;
}
