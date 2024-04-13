import { Route } from "react-router-dom";
import { Switch } from "react-router-dom";
import PaginaInicial from "../pages/Pagina_Inicial/Pagina_Inicial";

const Routes = () => {
  return (
        <Switch>
            <Route exact path="/">
                <PaginaInicial />
            </Route>
            <Route path="/login" >
                <div>
                    <h1>teste</h1>
                </div>
            </Route>
        </Switch>
  );
};

export default Routes;
