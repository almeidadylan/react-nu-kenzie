//import Button from "../../components/botoes/button/button";
//import NuKenzieWhite from "../../components/logo/logoWhite";
//import Descricao from "../../components/texto/texto";
import caixas from "../../assets/img/CutPaste_2022-02-10_15-22-39-302.png"
import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/loginForm/loginForm";


const Login = () => { 

    const history = useNavigate();

    return (
        <section className="App">
          <header className="App-header">
            <div className="App-header">
              <img className="caixa" src={caixas} />
              <LoginForm />
            </div>
          </header>
        </section>
    );
};

export default Login;