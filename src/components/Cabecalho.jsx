import { NavLink } from 'react-router-dom';
import { ITENS_NAVEGACAO } from '../config/rotas.js';
import { TEXTOS } from '../config/textos.js';

export function Cabecalho() {
  return (
    <header>
      <h1>{TEXTOS.titulo}</h1>
      <p>{TEXTOS.subtitulo}</p>
      <p className="boas-vindas">
        <marquee scrollamount="4">{TEXTOS.boasVindas}</marquee>
      </p>
      <nav>
        <ul>
          {ITENS_NAVEGACAO.map((item) => (
            <li key={item.caminho}>
              <NavLink to={item.caminho} end>
                {item.rotulo}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
