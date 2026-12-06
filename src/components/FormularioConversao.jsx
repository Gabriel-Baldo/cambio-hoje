import { MOEDAS } from '../config/moedas.js';
import { TEXTOS } from '../config/textos.js';
import { useConversor } from '../context/ConversorContext.jsx';
import { Campo } from './Campo.jsx';
import { SeletorMoeda } from './SeletorMoeda.jsx';

const CAMPOS_MOEDA = [
  { id: 'de', rotulo: TEXTOS.formulario.de },
  { id: 'para', rotulo: TEXTOS.formulario.para },
];

export function FormularioConversao() {
  const { entrada, favoritas, alterarEntrada, registrar } = useConversor();

  function aoEnviar(evento) {
    evento.preventDefault();
    registrar();
  }

  return (
    <form id="conversor-form" onSubmit={aoEnviar}>
      <Campo id="valor" rotulo={TEXTOS.formulario.valor}>
        <input
          type="number"
          id="valor"
          name="valor"
          value={entrada.valor}
          min="0"
          step="0.01"
          required
          onChange={(evento) => alterarEntrada('valor', evento.target.value)}
        />
      </Campo>
      {CAMPOS_MOEDA.map((campo) => (
        <Campo key={campo.id} id={campo.id} rotulo={campo.rotulo}>
          <SeletorMoeda
            id={campo.id}
            valor={entrada[campo.id]}
            aoMudar={(codigo) => alterarEntrada(campo.id, codigo)}
            moedas={MOEDAS}
            favoritas={favoritas}
          />
        </Campo>
      ))}
      <button type="submit">{TEXTOS.formulario.converter}</button>
    </form>
  );
}
