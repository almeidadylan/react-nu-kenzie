function Descricao({comentario1, comentSecond}){
    return (
        <div className="card">
            <div className="descricao-texto">
                <h3 className="titulo">
                {comentario1}
                </h3>
            </div>
            <p>{comentSecond}</p>
        </div>
    )
}

export default Descricao