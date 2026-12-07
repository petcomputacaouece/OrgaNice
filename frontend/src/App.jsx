import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './ui/Layout';
import { Home } from './pages/Home';
import { Perfil } from './pages/Perfil';
import { Pontos } from './pages/Pontos';
import { Modelo } from './pages/Modelo';
import { Tarefas } from './pages/Tarefas';
import Membros from './pages/Membros';
import Ranking from './pages/Ranking';
import { CaixaEntrada } from './pages/CaixaEntrada';
import { Calendario } from './pages/Calendario';
import { Registro } from './pages/Registro';
import { Login } from './pages/Login';
import { Grupos } from './pages/Grupos';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route index element={<Login />} />
        <Route path="registro" element={<Registro />} />
        <Route path="grupos" element={<Grupos />} />
        <Route path="/" element={<Layout />}>
          <Route path='home' element={<Home />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="pontos" element={<Pontos />} />
          <Route path="modelo" element={<Modelo />} />
          <Route path="membros" element={<Membros />} />
          <Route path="ranking" element={<Ranking />} />
          <Route path="tarefas" element={<Tarefas />} />
          <Route path="caixaEntrada" element={<CaixaEntrada />} />
          <Route path="calendario" element={<Calendario />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;