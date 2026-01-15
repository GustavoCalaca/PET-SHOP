import { useState } from 'react';

function CadastrarServico() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [duracao, setDuracao] = useState('');

  function salvarServico() {
    console.log('Nome do serviço:', nome);
    console.log('Preço:', preco);
    console.log('Duração:', duracao);
  }

// const response = await axios.post(
    //   "http://localhost:3000/addservico",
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
        <h1>Cadastro de Serviço </h1>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome do serviço"
        />

        <input
          type="number"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          placeholder="Digite o preço"
        />

        <input
          type="text"
          value={duracao}
          onChange={(e) => setDuracao(e.target.value)}
          placeholder="Digite a duração (ex: 2h, 30min)"
        />

        <p>Serviço: {nome}</p>
        <p>Preço: R$ {preco}</p>
        <p>Duração: {duracao}</p>

        <button onClick={salvarServico}>Cadastrar</button>
      </div>
    </>
  );
}

export default CadastrarServico;
