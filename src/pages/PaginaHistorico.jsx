import { useNavigate } from 'react-router-dom';
import { Historico } from '../components/Historico.jsx';
import { Secao } from '../components/Secao.jsx';
import { ROTAS } from '../config/rotas.js';
import { useConversor } from '../context/ConversorContext.jsx';

export function PaginaHistorico() {
  const { historico, carregarItem, limparHistorico } = useConversor();
  const navegar = useNavigate();

  function selecionar(item) {
    carregarItem(item);
    navegar(ROTAS.conversor.caminho);
  }

  return (
    <Secao id="historico" titulo={ROTAS.historico.rotulo}>
      <Historico itens={historico} aoSelecionar={selecionar} aoLimpar={limparHistorico} />
    </Secao>
  );
}
