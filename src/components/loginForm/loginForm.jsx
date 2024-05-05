import { useHistory } from "react-router-dom";
import Button from "../botoes/button/button";
import { FormStyled, H3Styled } from "./style";
import NuBlack from "../logo/logoBlack";
import Input from "../inputs/input/input";

function LoginForm () {

    const history = useHistory();

    return (
        <FormStyled>
            <H3Styled>Login</H3Styled>
            <Input 
                placeholder={"insira seu email"} 
                label={"email"} 
                h={"40px"} 
                w={"200px"}
                bdr={"5px"}
                p={"0px 10px"}
                bd={"solid 1px #c0c0c0"}
            />
            <Input 
                placeholder={"insira sua senha"} 
                label={"senha"} 
                type={"password"}
                h={"40px"} 
                w={"200px"}
                bdr={"5px"}
                p={"0px 10px"}
                bd={"solid 1px #c0c0c0"}
            />
            <Button text={"Login"} onClick={() => history.push("/home")} bg="#FD377E" p={"15px 97px"} bd={"8px"} h="44px"/>
        </FormStyled>
    );
};

export default LoginForm;