import { useState } from 'react';

function CadastrarProduto() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');

  function salvarProduto() {
    console.log('Nome do produto:', nome);
    console.log('Preço do produto:', preco);
  }

  // const response = await axios.post(
    //   "http://localhost:3000/addproduto",
    //   usuario,
    //   {
    //     headers: {
    //       "Content-Type": "application/json"
    //     }
    //   }
    // );



  return (
    <div>
      <h2>Cadastro de Produto</h2>
      <form onSubmit={(e) => { e.preventDefault(); salvarProduto(); }}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Preço:</label>
          <input
            type="number"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </div>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default CadastrarProduto;
