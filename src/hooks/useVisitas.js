import { useEffect, useRef, useState } from 'react';
import { CHAVES } from '../config/app.js';
import { useObterStorage } from '../context/ArmazemContext.jsx';
import { escolherValido, ehContadorValido } from '../lib/validacao.js';
import { criarArmazem } from '../services/armazem.js';

const VISITAS_INICIAIS = 0;

export function useVisitas() {
  const obterStorage = useObterStorage();
  const [visita, setVisita] = useState({ numero: VISITAS_INICIAIS, gravou: false });
  const contada = useRef(false);

  useEffect(() => {
    if (contada.current) return;
    contada.current = true;
    const armazem = criarArmazem(CHAVES.visitas, VISITAS_INICIAIS, obterStorage);
    const anterior = escolherValido(armazem.ler(), ehContadorValido, VISITAS_INICIAIS);
    const numero = anterior + 1;
    setVisita({ numero, gravou: armazem.gravar(numero) });
  }, [obterStorage]);

  return visita;
}
