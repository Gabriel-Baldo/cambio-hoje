import { createContext, useContext } from 'react';

const obterLocalStorage = () => globalThis.localStorage;

export const ArmazemContext = createContext(obterLocalStorage);

export function useObterStorage() {
  return useContext(ArmazemContext);
}
