import { useNavigate } from "react-router-dom";
import Button from "../botoes/button/button";
import Input from "../inputs/input/input";
import { DivStyled, FormStyled, H3Styled, H6Styled, PStyled } from "./style";


function SignupForm () {
    const history = useNavigate();

    return (
        <FormStyled>
            <H3Styled>Signup</H3Styled>
            <DivStyled>
                <H6Styled>Nome</H6Styled>
                <Input 
                    placeholder={"Insira seu Nome"}
                    label={"Nome"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <DivStyled>
                <H6Styled>Sobrenome</H6Styled>
                <Input 
                    placeholder={"Insira seu Sobrenome"}
                    label={"Sobrenome"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <DivStyled>
                <H6Styled>Data de nascimento</H6Styled>
                <Input 
                    placeholder={"Insira sua Data de Nascimento"}
                    type={"date"}
                    label={"Data de Nascimento"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <DivStyled>
                <H6Styled>Email</H6Styled>
                <Input 
                    placeholder={"Insira seu Email"}
                    type={"email"}
                    label={"email"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <DivStyled>
                <H6Styled>Insira sua senha</H6Styled>
                <Input 
                    placeholder={"Insira sua Senha"}
                    type={"password"}
                    label={"Senha"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <DivStyled>
                <H6Styled>Confirme sua senha</H6Styled>
                <Input 
                    placeholder={"Confirme sua senha"}
                    label={"Confirme sua senha"}
                    type={"password"}
                    h={"40px"}
                    w={"250px"}
                    bdr={"5px"}
                    p={"0px 10px"}
                    bd={"solid 1px #c0c0c0"}
                />
            </DivStyled>
            <PStyled onClick={() => history.push("/login")}>
                Já possui uma conta? Faça Login.
            </PStyled>
            

            <Button 
                text={"Cadastrar"}
                onClick={() => history.push("/home")}
                bg="#FD377E"
                p={"15px 87px"}
                bd={"8px"}
                h="44px"
                w={"274px"}
                m={"0px 15px 15px 15px"}
            />
            
        </FormStyled>
    );
};

export default SignupForm;
/* 
<DivStyled>
    <H6Styled>Sexo</H6Styled>
    <Input 
        placeholder={"Insira seu Sexo"}
        label={"Sexo"}
        h={"40px"}
        w={"250px"}
        bdr={"5px"}
        p={"0px 10px"}
        bd={"solid 1px #c0c0c0"}
    />
</DivStyled> 

*/