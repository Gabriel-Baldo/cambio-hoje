import { Anuncio } from '../components/Anuncio.jsx';
import { FormularioConversao } from '../components/FormularioConversao.jsx';
import { ListaFavoritas } from '../components/ListaFavoritas.jsx';
import { Resultado } from '../components/Resultado.jsx';
import { Secao } from '../components/Secao.jsx';
import { StatusCotacoes } from '../components/StatusCotacoes.jsx';
import { MOEDAS } from '../config/moedas.js';
import { TEXTOS } from '../config/textos.js';
import { useConversor } from '../context/ConversorContext.jsx';

export function PaginaConversor() {
  const { cotacoes, conversao, favoritas, alternarFavorita } = useConversor();
  return (
    <>
      <Secao id="ferramenta" titulo={TEXTOS.conversor.titulo}>
        <FormularioConversao />
        <ListaFavoritas moedas={MOEDAS} favoritas={favoritas} aoAlternar={alternarFavorita} />
        <Resultado conversao={conversao} />
        <StatusCotacoes cotacoes={cotacoes} />
      </Secao>
      <Anuncio />
    </>
  );
}
