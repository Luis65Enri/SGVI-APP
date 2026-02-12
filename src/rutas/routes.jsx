import { Route, createBrowserRouter, createRoutesFromElements, Navigate } from "react-router-dom";
import MenuLayout from "./MenuLayout";
import HomeMotoristas from "../paginas/menu/motorista/HomeMotorista";
import HomeVehiculos from "../paginas/menu/vehiculo/HomeVehiculo";
import HomeRegistros from "../paginas/menu/registro/HomeRegistro";

const routes = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/">
            <Route index element={<Navigate to="/app/admin/vehiculos" />} />

            <Route path="app/admin" element={<MenuLayout />}>
                <Route index element={<HomeVehiculos />} />
                <Route path="vehiculos" element={<HomeVehiculos />} />
                <Route path="motoristas" element={<HomeMotoristas />} />
                <Route path="registros" element={<HomeRegistros />} />
            </Route>

            <Route path="*" element={<Navigate to="/app/admin/vehiculos" />} />
        </Route>
    )
);


export default routes;

