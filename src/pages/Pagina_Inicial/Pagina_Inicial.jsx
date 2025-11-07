//import BotaoPink from "../../components/botoes/botaoPink";
import NuKenzieWhite from "../../components/logo/logoWhite";
import Descricao from "../../components/texto/texto";
import caixas from "../../assets/img/CutPaste_2022-02-10_15-22-39-302.png"
import { useNavigate, Link } from "react-router-dom";
import Button from "../../components/botoes/button/button";


const PaginaInicial = () => {

  const history = useNavigate()

  return (
    <section className="App">
      <header className="App-header">
        <div className="App-header">
          <div>
            <NuKenzieWhite />
            <Descricao
              comentario1={"Centralize o controle das suas finanças"}
              comentSecond={"de forma rápida e segura"}
            />
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <Button text={"Iniciar"}  bg="#FD377E" p={"15px 97px"} bd={"8px"} h="44px"/>
            </Link>
          </div>
          <img className="caixa" src={caixas} />
        </div>
      </header>
    </section>
  );
};

export default PaginaInicial;
