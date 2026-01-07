import { useState } from 'react';

function CadastrarUsuario() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [dataAniversario, setDataAniversario] = useState('');
  const [cpf, setCpf] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [ativo, setAtivo] = useState('true');
  const [email, setEmail] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  function salvarUsuario() {
    const usuario = {
      nome,
      idade,
      dataAniversario,
      cpf,
      cnpj,
      ativo,
      email,
      login,
      senha
    };

    console.log("Usuário salvo:", usuario);
  }

  return (
    <div className="container">
      <h1>Cadastrar Usuário</h1>

      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome completo"
      />

      <input
        type="number"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
        placeholder="Idade"
      />

      <input
        type="date"
        value={dataAniversario}
        onChange={(e) => setDataAniversario(e.target.value)}
      />

      <input
        type="text"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
        placeholder="CPF"
      />

      <input
        type="text"
        value={cnpj}
        onChange={(e) => setCnpj(e.target.value)}
        placeholder="CNPJ"
      />

      <select value={ativo} onChange={(e) => setAtivo(e.target.value)}>
        <option value="true">Ativo</option>
        <option value="false">Inativo</option>
      </select>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
      />

      <input
        type="text"
        value={login}
        onChange={(e) => setLogin(e.target.value)}
        placeholder="Login"
      />

      <input
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        placeholder="Senha"
      />

      <button onClick={salvarUsuario}>Cadastrar</button>
    </div>
  );
}

export default CadastrarUsuario;
