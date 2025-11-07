import { Route, Routes } from "react-router-dom";
import Home from "../pages/Dashbord/Home/dashbord";
import Login from "../pages/Login/login";
import PaginaInicial from "../pages/Pagina_Inicial/Pagina_Inicial";
import Signup from "../pages/Signup/signup";

const RoutesApp = () => {
  return (
        <Routes>
            <Route exact path="/">
                <PaginaInicial />
            </Route>
            <Route path="/login" >
                <Login />
            </Route>
            <Route path="/home">
                <Home />
            </Route>
            <Route path="/signup">
                <Signup />
            </Route>
        </Routes>
  );
};

export default RoutesApp;
