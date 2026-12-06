import { TEXTOS } from '../config/textos.js';
import { Secao } from './Secao.jsx';

export function Anuncio() {
  return (
    <Secao id="anuncio" titulo={TEXTOS.anuncio} rotulo={TEXTOS.anuncio}>
      <div className="anuncio-box">{TEXTOS.anuncio}</div>
    </Secao>
  );
}
