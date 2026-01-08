import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ListarUsuario from './view/usuario/listar-usuario';
import CadastrarUsuario from './view/usuario/cadastro-usuario';
import ListarDoenca from './view/doenca/listar-doenca';
import CadastrarDoenca from './view/doenca/cadastrar-doenca';
import ListarProduto from './view/doenca/listar-produto';
import CadastrarProduto from './view/doenca/cadastrar-produto';
import ListarServico from './view/doenca/listar-servico';
import CadastrarServico from './view/doenca/cadastrar-servico';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/usuario/cadastrar" element={<CadastrarUsuario />} />
          <Route path="/usuario/listar" element={<ListarUsuario />} />
          <Route path="/doenca/listar" element={<ListarDoenca />} />
          <Route path="/doenca/cadastrar" element={<CadastrarDoenca />} />
          <Route path="/produto/listar" element={<ListarProduto />} />
          <Route path="/produto/cadastrar" element={<CadastrarProduto />} />
          <Route path="/servico/listar" element={<ListarServico />} />
          <Route path="/servico/cadastrar" element={<CadastrarServico />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}



export default App;
