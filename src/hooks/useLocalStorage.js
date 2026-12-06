import { useEffect, useState } from 'react';
import { useObterStorage } from '../context/ArmazemContext.jsx';
import { criarArmazem } from '../services/armazem.js';

const identidade = (valor) => valor;

export function useLocalStorage(chave, valorInicial, sanear = identidade) {
  const obterStorage = useObterStorage();
  const [armazem] = useState(() => criarArmazem(chave, valorInicial, obterStorage));
  const [valor, setValor] = useState(() => sanear(armazem.ler()));

  useEffect(() => {
    armazem.gravar(valor);
  }, [armazem, valor]);

  return [valor, setValor];
}
