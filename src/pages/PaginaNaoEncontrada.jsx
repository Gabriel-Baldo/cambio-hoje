import { Link } from 'react-router-dom';
import { Secao } from '../components/Secao.jsx';
import { ROTAS } from '../config/rotas.js';
import { TEXTOS } from '../config/textos.js';

export function PaginaNaoEncontrada() {
  return (
    <Secao id="nao-encontrada" titulo={TEXTOS.naoEncontrada.titulo}>
      <p>{TEXTOS.naoEncontrada.mensagem}</p>
      <Link to={ROTAS.conversor.caminho}>{ROTAS.conversor.rotulo}</Link>
    </Secao>
  );
}
