import { useState } from "react";

function ListarUsuario() {
  const [nome, setNome] = useState('');

  return (
    <div className='container'>
      <h1>Listar Usuário</h1>

      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder='Digite seu nome'
      />
    </div>
  );
}

export default ListarUsuario;
