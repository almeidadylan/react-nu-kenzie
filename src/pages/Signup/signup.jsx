import caixas from "../../assets/img/CutPaste_2022-02-10_15-22-39-302.png"
//import { useNavigate } from "react-router-dom";
import SignupForm from "../../components/signupForm/signupForm";
//import LoginForm from "../../components/loginForm/loginForm";


const Signup = () => { 

    //const history = useNavigate();

    return (
        <section className="App">
            <header className="App-header">
                <div className="App-header">
                    <img className="caixa" src={caixas} />
                    <SignupForm />
                </div>
            </header>
        </section>
    );
};

export default Signup;