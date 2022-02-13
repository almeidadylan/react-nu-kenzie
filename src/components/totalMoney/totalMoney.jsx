function Totalmoney({listTransactions, reduzir}){

    return (
        <div className="card-total-value">
            <h2 className="h2-total">Valor total:</h2>
            <span className="valor-total-span">R$ {reduzir}</span>
        </div>
    )
}
export default Totalmoney