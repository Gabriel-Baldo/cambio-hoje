import { TEXTOS } from '../config/textos.js';
import { separarFavoritas } from '../lib/favoritas.js';
import { GrupoOpcoes, Opcoes } from './Opcoes.jsx';

export function SeletorMoeda({ id, valor, aoMudar, moedas, favoritas }) {
  const grupos = separarFavoritas(moedas, favoritas);
  return (
    <select id={id} name={id} value={valor} onChange={(evento) => aoMudar(evento.target.value)}>
      <GrupoOpcoes rotulo={TEXTOS.favoritas} moedas={grupos.favoritas} />
      <Opcoes moedas={grupos.outras} />
    </select>
  );
}
