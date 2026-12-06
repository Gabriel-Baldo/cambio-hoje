import { TEXTOS } from '../config/textos.js';
import { formatarMoeda } from '../lib/formatacao.js';

function Aviso({ estado }) {
  return <p>{TEXTOS.resultado[estado]}</p>;
}

function ConversaoPronta({ valor, de, para, resultado, taxa }) {
  return (
    <>
      <p className="valor">{formatarMoeda(resultado, para)}</p>
      <p>
        <small>
          {TEXTOS.resultado.detalhe(
            `${formatarMoeda(valor, de)} = ${formatarMoeda(resultado, para)}`,
            de,
            formatarMoeda(taxa, para),
          )}
        </small>
      </p>
    </>
  );
}

const VISOES = {
  invalido: Aviso,
  carregando: Aviso,
  erro: Aviso,
  ok: ConversaoPronta,
};

export function Resultado({ conversao }) {
  const Visao = VISOES[conversao.estado];
  return (
    <div id="resultado" aria-live="polite">
      <h3>{TEXTOS.resultado.titulo}</h3>
      <Visao {...conversao} />
    </div>
  );
}
