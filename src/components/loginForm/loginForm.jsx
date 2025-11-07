import { useNavigate } from "react-router-dom";
import Button from "../botoes/button/button";
import { DivStyled, FormStyled, H3Styled, H6Styled, PStyled } from "./style";
import NuBlack from "../logo/logoBlack";
import Input from "../inputs/input/input";

function LoginForm() {
  const history = useNavigate();

  return (
    <FormStyled>
      <H3Styled>Login</H3Styled>
      <DivStyled>
        <H6Styled>Email</H6Styled>
        <Input
          placeholder={"Insira seu email"}
          label={"email"}
          h={"40px"}
          w={"250px"}
          bdr={"5px"}
          p={"0px 10px"}
          bd={"solid 1px #c0c0c0"}
        />
      </DivStyled>
      <DivStyled>
        <H6Styled>Senha</H6Styled>
        <Input
          placeholder={"Insira sua senha"}
          label={"senha"}
          type={"password"}
          h={"40px"}
          w={"250px"}
          bdr={"5px"}
          m={"0 0 0 0"}
          p={"0px 10px"}
          bd={"solid 1px #c0c0c0"}
        />
      </DivStyled>
      <PStyled onClick={() => history.push("/signup")}>
        Não possui conta? Crie sua conta
      </PStyled>
      <Button
        text={"Login"}
        onClick={() => history.push("/home")}
        bg="#FD377E"
        p={"15px 87px"}
        bd={"8px"}
        h="44px"
        w={"274px"}
        m={"0 15px 15px 15px"}
      />
    </FormStyled>
  );
}

export default LoginForm;
