export function escolherValido(candidato, ehValido, padrao) {
  if (!ehValido(candidato)) return padrao;
  return candidato;
}

export function ehObjeto(valor) {
  return valor !== null && typeof valor === 'object';
}

export function ehContadorValido(valor) {
  return Number.isInteger(valor) && valor >= 0;
}

export function ehNumeroFinito(valor) {
  return typeof valor === 'number' && Number.isFinite(valor);
}
