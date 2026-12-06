export function Opcoes({ moedas }) {
  return moedas.map((moeda) => (
    <option key={moeda.codigo} value={moeda.codigo}>
      {moeda.nome}
    </option>
  ));
}

export function GrupoOpcoes({ rotulo, moedas }) {
  if (moedas.length === 0) return null;
  return (
    <optgroup label={rotulo}>
      <Opcoes moedas={moedas} />
    </optgroup>
  );
}
