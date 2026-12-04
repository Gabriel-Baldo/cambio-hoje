import { TEXTOS } from '../config/textos.js';

export function StatusCotacoes({ cotacoes }) {
  return (
    <p id="status" aria-live="polite">
      <small>{TEXTOS.status[cotacoes.status](cotacoes)}</small>
    </p>
  );
}
