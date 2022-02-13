function BotaoGray({ funcao, nomeBotao }){
    return (
        <button className="button-gray" onClick={funcao}>{nomeBotao}</button>
    )
}

export default BotaoGray