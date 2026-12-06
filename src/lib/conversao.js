export function parseValor(bruto) {
  const texto = String(bruto).trim().replace(',', '.');
  if (texto === '') return null;
  const numero = Number(texto);
  if (!Number.isFinite(numero) || numero < 0) return null;
  return numero;
}

export function converter(valor, de, para, taxas) {
  return (valor * taxas[de]) / taxas[para];
}

export function calcular(entrada, cotacoes) {
  const valor = parseValor(entrada.valor);
  if (valor === null) return { estado: 'invalido' };
  if (cotacoes.status !== 'pronto') return { estado: cotacoes.status };
  const { de, para } = entrada;
  return {
    estado: 'ok',
    valor,
    de,
    para,
    resultado: converter(valor, de, para, cotacoes.taxas),
    taxa: converter(1, de, para, cotacoes.taxas),
  };
}
