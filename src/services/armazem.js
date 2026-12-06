export function criarArmazem(chave, valorInicial, obterStorage = () => globalThis.localStorage) {
  const inicial = JSON.stringify(valorInicial);

  function padrao() {
    return JSON.parse(inicial);
  }

  function mesmoTipo(lido) {
    return (
      lido !== null &&
      typeof lido === typeof valorInicial &&
      Array.isArray(lido) === Array.isArray(valorInicial)
    );
  }

  return {
    ler() {
      try {
        const bruto = obterStorage().getItem(chave);
        if (bruto === null) return padrao();
        const lido = JSON.parse(bruto);
        if (!mesmoTipo(lido)) return padrao();
        return lido;
      } catch {
        return padrao();
      }
    },
    gravar(valor) {
      try {
        obterStorage().setItem(chave, JSON.stringify(valor));
        return true;
      } catch {
        return false;
      }
    },
  };
}
