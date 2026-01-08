import { useState } from 'react';

function CadastrarUsuario() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [dataAniversario, setDataAniversario] = useState('');
  const [cpf, setCpf] = useState('');
  const [ativo, setAtivo] = useState('true');
  const [email, setEmail] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  function salvarUsuario() {
    const usuario = {
      nome:nome,
      idade:idade,
      dataAniversario:dataAniversario,
      cpf:cpf,
      ativo:ativo,
      email:email,
      login:login,
      senha:senha
    };

    // const response = await axios.post(
    //   "http://localhost:3000/addusuario",
    //   usuario,
    //   {
    //     headers: {
    //       "Content-Type": "application/json"
    //     }
    //   }
    // );

    console.log("Usuário salvo:", usuario);
  }

  return (
    <div className="container">
      <h1>Cadastrar Usuário</h1> 

      
      <div className="row-flex">
        <div className="col-3">
      <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome completo"
        />
        </div>
      <div className="col-3">
  <input
        type="text"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
        placeholder="CPF"
      />
      </div>
      <div className="col-3">
   <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
      />
      </div>
      
      </div>

      <div className="row">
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
      <select value={ativo} onChange={(e) => setAtivo(e.target.value)}>
        <option value="true">Ativo</option>
        <option value="false">Inativo</option>
      </select>
      </div>
    
      <div className="row">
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
      </div>

      <button onClick={salvarUsuario}>Cadastrar</button>
    </div>
  );
}

export default CadastrarUsuario;
