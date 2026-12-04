import { TEXTOS } from '../config/textos.js';

export function ListaFavoritas({ moedas, favoritas, aoAlternar }) {
  return (
    <div id="favoritas">
      <h3>{TEXTOS.listaFavoritas}</h3>
      <ul id="favoritas-lista">
        {moedas.map((moeda) => {
          const favorita = favoritas.includes(moeda.codigo);
          return (
            <li key={moeda.codigo}>
              <button
                type="button"
                aria-pressed={favorita}
                title={TEXTOS.acaoFavorita[favorita] + moeda.nome}
                onClick={() => aoAlternar(moeda.codigo)}
              >
                {TEXTOS.estrela[favorita]} {moeda.codigo}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
