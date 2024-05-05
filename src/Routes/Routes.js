import { Route } from "react-router-dom";
import { Switch } from "react-router-dom";
import Home from "../pages/Dashbord/Home/dashbord";
import Login from "../pages/Login/login";
import PaginaInicial from "../pages/Pagina_Inicial/Pagina_Inicial";

const Routes = () => {
  return (
        <Switch>
            <Route exact path="/">
                <PaginaInicial />
            </Route>
            <Route path="/login" >
                <Login />
            </Route>
            <Route path="/home">
                <Home />
            </Route>
        </Switch>
  );
};

export default Routes;
