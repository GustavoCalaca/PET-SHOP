import { useState } from 'react';

function CadastrarDoenca() {
  const [nome, setNome] = useState('');
  const [caracteristica, setCaracteristica] = useState('');

  function CadastrarDoenca() {
    console.log('Nome da doença:', nome);
    console.log('Característica:', caracteristica);
  }

// const response = await axios.post(
    //   "http://localhost:3000/adddoenca",
    //   usuario,
    //   {
    //     headers: {
    //       "Content-Type": "application/json"
    //     }
    //   }
    // );

  return (
    <>
      <div className='container'>
        <h1>Cadastro de Doença </h1>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome da doença"
        />

        <input
          type="text"
          value={caracteristica}
          onChange={(e) => setCaracteristica(e.target.value)}
          placeholder="Digite a característica"
        />

        <p>Doença: {nome}</p>
        <p>Característica: {caracteristica}</p>

        <button onClick={CadastrarDoenca}>Cadastrar</button>
      </div>
    </>
  );
}

export default CadastrarDoenca;
