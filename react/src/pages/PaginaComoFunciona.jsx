import { Secao } from '../components/Secao.jsx';
import { MOEDAS } from '../config/moedas.js';
import { TEXTOS } from '../config/textos.js';

export function PaginaComoFunciona() {
  const conteudo = TEXTOS.comoFunciona;
  return (
    <Secao id="como-funciona" titulo={conteudo.titulo}>
      <h3>{conteudo.comoUsar.titulo}</h3>
      <ol>
        {conteudo.comoUsar.passos.map((passo) => (
          <li key={passo}>{passo}</li>
        ))}
      </ol>
      <h3>{conteudo.moedas.titulo}</h3>
      <ul>
        {MOEDAS.map((moeda) => (
          <li key={moeda.codigo}>{conteudo.moedas.item(moeda)}</li>
        ))}
      </ul>
      <h3>{conteudo.monetizacao.titulo}</h3>
      <p>{conteudo.monetizacao.texto}</p>
    </Secao>
  );
}
