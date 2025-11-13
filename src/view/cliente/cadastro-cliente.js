import { useState } from 'react';

function CadastroCliente() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  function salvarCliente() {
    console.log(nome);
    console.log(email);
  }

  return (
    <>
      <div className='container'>
        <h1>Tiruliru baby! 🚀</h1>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder='Digite seu nome'
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='Digite seu e-mail'
        />

        <p>{nome}</p>

        <button onClick={salvarCliente}>Cadastrar</button>
      </div>
    </>
  );
}

export default CadastroCliente;
