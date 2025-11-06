import './App.css';
import ListarCliente from './view/cliente/listar-cliente';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {


  return (
      <>
        <BrowserRouter> 
          <Routes>
            <Route path="/listar-cliente" element={<ListarCliente />} />
          </Routes>
        </BrowserRouter>
      </>
    );
}

export default App;



//1 - Criar duas novas rotas cadastrar e listar 
// EX: <Route path="/listar-{nome da entidade}" element={<ListarCliente />} /> 

//2 - Criar uma nova tela 
// function ListarUsuario() {
//   return (
//     <div>
//       <h1>Listar Usuario</h1>
//     </div>
//   )
// }
// export default ListarUsuario;
// 3 - Importar a nova tela na App.js
// 4 - Criar o layout da sua tela  = quando chegar nesta etapa estudar o html e css e já aproveitar e fazer o layout da sua tela 
//


// Estudar HTML, CSS 



