import { useState } from "react";

function ListarServico() {

    const [nome, setNome] = useState('');
    
    return (
        <>
            <div className='container'>
                <h1>Tiruliru baby! 🚀</h1>
                <input type="text" 
                value={nome}  
                onChange={(e) => setNome(e.target.value)}
                placeholder='Digite seu nome' />
            </div>
        </>

    )
}
export default ListarCliente;