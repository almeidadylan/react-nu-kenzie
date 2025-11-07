import { Route, Routes } from "react-router-dom";
import Home from "../pages/Dashbord/Home/dashbord";
import Login from "../pages/Login/login";
import PaginaInicial from "../pages/Pagina_Inicial/Pagina_Inicial";
import Signup from "../pages/Signup/signup";

const RoutesApp = () => {
  return (
        <Routes>
            <Route exact path="/" 
                element={<PaginaInicial />}>
            </Route>
            <Route path="/login" 
                element={<Login />}>
            </Route>
            <Route path="/home" 
                element={<Home />}>
            </Route>
            <Route path="/signup" 
                element={<Signup />}>
            </Route>
        </Routes>
  );
};

export default RoutesApp;
