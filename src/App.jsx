import { Route, Routes } from 'react-router-dom';
import { Cabecalho } from './components/Cabecalho.jsx';
import { Rodape } from './components/Rodape.jsx';
import { ROTAS } from './config/rotas.js';
import { PaginaComoFunciona } from './pages/PaginaComoFunciona.jsx';
import { PaginaConversor } from './pages/PaginaConversor.jsx';
import { PaginaHistorico } from './pages/PaginaHistorico.jsx';
import { PaginaNaoEncontrada } from './pages/PaginaNaoEncontrada.jsx';

export default function App() {
  return (
    <>
      <Cabecalho />
      <main>
        <Routes>
          <Route path={ROTAS.conversor.caminho} element={<PaginaConversor />} />
          <Route path={ROTAS.historico.caminho} element={<PaginaHistorico />} />
          <Route path={ROTAS.comoFunciona.caminho} element={<PaginaComoFunciona />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
    </>
  );
}
