import Card from "../card/card"
import React, {useState} from 'react'
function List({listTransactions, funcao}){

    const [funcTodos, setFuncTodos] = useState(true)
    const [funcEntradas, setFuncEntradas] = useState(false)
    const [funcDespesas, setFuncDespesas] = useState(false)


    function todos(){
        setFuncDespesas(false)
        setFuncEntradas(false)
        setFuncTodos(true)
        console.log('funcao todos')
    }
    function entradas(){
        setFuncDespesas(false)
        setFuncEntradas(true)
        setFuncTodos(false)
        console.log('entradas')
    }
    function despesas(){
        setFuncDespesas(true)
        setFuncEntradas(false)
        setFuncTodos(false)
        console.log('saidas')
    }

    if(funcTodos === true){
        return (
            <div className='card-financas'>
                <div className="card-filtros">
                    <div>
                        <h2 className="resumo">Resumo financeiro</h2>
                    </div>
                    <div className="botes-filtro">
                        <button onClick={todos} className="todos">Todos</button>
                        <button onClick={entradas} className="entradas">Entradas</button>
                        <button onClick={despesas} className="despesas">Despesas</button>
                    </div>
                </div>
                <ul>
                    {listTransactions.map((item, index) => (
                        <Card bancoDeDados={item}/>
                    ))}
                </ul>
            </div>
    )}
    if(funcEntradas === true){
        return (
            <div className='card-financas'>
                <div className="card-filtros">
                    <div>
                        <h2 className="resumo">Resumo financeiro</h2>
                    </div>
                    <div className="botes-filtro">
                        <button onClick={todos} className="todos">Todos</button>
                        <button onClick={entradas} className="entradas">Entradas</button>
                        <button onClick={despesas} className="despesas">Despesas</button>
                    </div>
                </div>
                <ul>
                    {listTransactions.map((item, index) => (
                        item.type === 'entrada'? (<Card bancoDeDados={item}/>) : (null)
                    ))}
                </ul>
            </div>
    )}
    if(funcDespesas === true){
        return (
            <div className='card-financas'>
                <div className="card-filtros">
                    <div>
                        <h2 className="resumo">Resumo financeiro</h2>
                    </div>
                    <div className="botes-filtro">
                        <button onClick={todos} className="todos">Todos</button>
                        <button onClick={entradas} className="entradas">Entradas</button>
                        <button onClick={despesas} className="despesas">Despesas</button>
                    </div>
                </div>
                <ul>
                    {listTransactions.map((item, index) => (
                        item.type === 'saída'? (<Card bancoDeDados={item}/>) : (null)
                    ))}
                </ul>
            </div>
    )}
}

export default List