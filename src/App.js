import './App.css';
//import React, {useState} from 'react';
import RoutesApp from './Routes/RoutesApp';


const App = () => {
  return <RoutesApp />;
};

export default App;

/*
const [contador, setContador] = useState(0)

  const [num, setNum] = useState(1)
  const [log, setLog] = useState(false)
  const [listTransactions, setListTransactions] = useState([
    { description: "Salário recebido", type: "entrada", value: 2500 },
    { description: "Conta de luz", type: "saída", value: -150 }
  ])
  const valorTotal = listTransactions.reduce((valorAnterior, valorAtual) => {
    return valorAnterior.value + valorAtual.value;
  });

  const [reduzir, setReduzir] = useState(valorTotal)


  function login(){
    setLog(true)
  }
  function logout(){
    setLog(false)
}

  if(log === false){
    return (
    <section className="App">
    <header className="App-header">
        <div className='App-header'>
          <div>
            <NuKenzieWhite />
            <Descricao comentario1={'Centralize o controle das suas finanças'} comentSecond={'de forma rápida e segura'}/>
            <Botaopink funcao={login} nomeBotao={'Iniciar'}/>
          </div>
          <img  className="caixa" src={caixas}/>
        </div>
    </header>
  </section>)
  } else{
  return (
    <section className="interface-usuario">
      <header className="App-menu">
        <NuBlack />
        <BotaoGray funcao={logout} nomeBotao={'sair'}/>
      </header>
      <div className='corpo-do-site'>
        <div className='card-left'>
          <Formulario 
            listTransactions={listTransactions} 
            setListTransactions={setListTransactions}
            Num={num} setNum={setNum}
            reduzir={reduzir}
            setReduzir={setReduzir}
          />
          <Totalmoney listTransactions={listTransactions} reduzir={reduzir}/>
        </div>
        <div className='card-rigth'>
          <List listTransactions={listTransactions}/> 
        </div>
      </div>
    </section>
  )
  }
*/
