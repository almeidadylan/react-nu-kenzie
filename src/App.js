import './App.css';
import NuKenzieWhite from './components/logo/logoWhite'
import Descricao from './components/texto/texto'
import Botaopink from './components/botoes/botaoPink';
import caixas from './assets/img/CutPaste_2022-02-10_15-22-39-302.png'
import React, {useState} from 'react';
import BotaoGray from './components/botoes/botaoGray';
import NuBlack from './components/logo/logoBlack';
import Formulario from './components/form/form'
import List from './components/list/list'
import Totalmoney from './components/totalMoney/totalMoney';
import Routes from './Routes/Routes';


function App() {
  return <Routes />
}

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
