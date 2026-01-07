import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import CadastrarUsuario from './view/usuario/cadastrar-usuario';
import ListarUsuario from './view/usuario/listar-usuario';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/usuario/cadastrar" element={<CadastrarUsuario />} />
          <Route path="/usuario/listar" element={<ListarUsuario />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
