import { TEXTOS } from '../config/textos.js';
import { formatarData, formatarMoeda } from '../lib/formatacao.js';

export function Historico({ itens, aoSelecionar, aoLimpar }) {
  return (
    <>
      <p id="historico-vazio" hidden={itens.length > 0}>
        {TEXTOS.historico.vazio}
      </p>
      <ol id="historico-lista">
        {itens.map((item, indice) => (
          <li key={`${item.data}-${indice}`}>
            <button type="button" onClick={() => aoSelecionar(item)}>
              <span>
                {formatarMoeda(item.valor, item.de)} → {formatarMoeda(item.resultado, item.para)}
              </span>
              <small>{formatarData(item.data)}</small>
            </button>
          </li>
        ))}
      </ol>
      <button type="button" id="historico-limpar" hidden={itens.length === 0} onClick={aoLimpar}>
        {TEXTOS.historico.limpar}
      </button>
    </>
  );
}
