function Card({bancoDeDados}){
    if(bancoDeDados.type === 'entrada'){
        return  ( 
            <li className='li-green'>
                <div className="li-left">
                    <h2 className="descricao-li">{bancoDeDados.description}</h2>
                    <h6 className="tipo-li">{bancoDeDados.type}</h6>
                </div>
                <div className="li-right">
                    <h3 className="valor">R$ {bancoDeDados.value}</h3>
                    <button className="btn-remove">X</button>
                </div> 
            </li>)}
    else{
        return (
        <li className='li-gray' >
            <div className="li-left">
                <h2 className="descricao-li">{bancoDeDados.description}</h2>
                <h6 className="tipo-li">{bancoDeDados.type}</h6>
            </div>
            <div className="li-right">
                <h3 className="valor">R$ {bancoDeDados.value}</h3>
                <button className="btn-remove">X</button>
            </div> 
        </li>)
    }
}
export default Card