import { SITE } from '../config/site.js';
import { TEXTOS } from '../config/textos.js';
import { useVisitas } from '../hooks/useVisitas.js';

export function Rodape() {
  const { numero, gravou } = useVisitas();
  return (
    <footer>
      <p>{TEXTOS.rodape.direitos(SITE.ano, TEXTOS.titulo, SITE.disciplina)}</p>
      <p>
        {TEXTOS.rodape.feitoPor} <a href={SITE.autor.portfolio}>{SITE.autor.nome}</a> —{' '}
        <a href={SITE.autor.github}>{TEXTOS.rodape.github}</a>
      </p>
      <p id="visitas">{TEXTOS.visitas[gravou](numero)}</p>
      <p>
        <small>{SITE.otimizado}</small>
      </p>
      <p>
        <small>{SITE.creditoFoto}</small>
      </p>
    </footer>
  );
}
