const ALTERNAR = {
  true: (lista, codigo) => lista.filter((item) => item !== codigo),
  false: (lista, codigo) => lista.concat([codigo]),
};

export function alternarFavorita(lista, codigo) {
  return ALTERNAR[lista.includes(codigo)](lista, codigo);
}

export function separarFavoritas(moedas, favoritas) {
  return {
    favoritas: moedas.filter((moeda) => favoritas.includes(moeda.codigo)),
    outras: moedas.filter((moeda) => !favoritas.includes(moeda.codigo)),
  };
}

export function sanearFavoritas(lista, codigos) {
  return lista.filter((codigo) => codigos.includes(codigo));
}
