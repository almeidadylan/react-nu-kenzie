import React, {useState} from 'react'
function Formulario({listTransactions, setListTransactions, setNum, Num, reduzir, setReduzir}){

    const [descricao, setDescricao] = useState("")
    const [tipo, setTipo] = useState('entrada')
    const [valor, setValor] = useState(1)

    function add(){
        console.log(descricao)
        console.log(tipo)
        console.log(valor)
        console.log(valor + valor)
        console.log(listTransactions)
        setNum(Num + 1)
        if(tipo === 'entrada'){
            setReduzir(reduzir + valor)
            return listTransactions.push({ 
                description: descricao,
                type: tipo,
                value: valor
            })
        }else{
            setReduzir(reduzir - valor)
            return listTransactions.push({ 
                description: descricao,
                type: tipo,
                value: -valor
            })
        }
    }
    return (
        <div className="card-principal">
            <h5 className='h5-descricao'>Descrição</h5>
            <input 
            id='descricao' 
            type="text" 
            value={descricao} 
            placeholder="Digite aqui sua descrição"
            onChange={(event) => setDescricao(event.target.value)}/>
            <h6>Ex: Compra de roupas</h6>
            <div className="card-valores">
                <div className="part-valor">
                    <h5>Valor</h5>
                    <div className="input-valor">
                        <input 
                        id='campoValor' 
                        type="number" 
                        value={valor} 
                        placeholder="1"
                        onChange={(event) => setValor(parseInt(event.target.value))}/>
                        <h6 id="cifrao">R$</h6>
                    </div>
                </div>
                <div className="part-tipo">
                    <h5>Tipo de valor</h5>
                    <select value={tipo} id='tipoValor' name="tipo" onChange={(event) => setTipo(event.target.value)}>
                        <option value="entrada">entrada</option>
                        <option value="saída">saída</option>
                    </select>
                </div>
            </div>
            <button className="button-enviar" onClick={add}>Inserir valor</button>
        </div>
    )
}

export default Formulario