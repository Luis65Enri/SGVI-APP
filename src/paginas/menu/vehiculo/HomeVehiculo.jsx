import React, { useState, useEffect, useRef} from 'react';
import { Card } from 'primereact/card';
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { VehiculosListar } from "../../../configuracion/apiUrls";
import TablaVehiculos from './TablasVehiculo';
import ModalVehiculo from './ModalVehiculo';
import { mostraAlertaError } from "../../../componentes/alerts/sweetAlert";
import Mensaje from "../../../componentes/alerts/Mensaje";

const HomeVehiculos = () => {
    const msj = useRef(null);
    const [listaVehiculos, setListaVehiculos] = useState([]);

    const fetchData = async (url, setData, errorMsg) => {
        try {
            const response = await AxiosPublico.get(url);
            setData(response.data);
        } catch (error) {
            console.error(`Error fetching ${url}:`, error);
            mostraAlertaError(errorMsg, "Error");
        }
    };

    const ActualizarLista = () => {
        fetchData(VehiculosListar, setListaVehiculos, "Error al cargar la lista de vehículos");
    };

    useEffect(() => {
        ActualizarLista();
    }, []);

    return (
        <Card title="Gestión de Vehículos" className="shadow-2">
            <Mensaje ref={msj} />
            <div className="flex justify-content-end mb-4">
                <ModalVehiculo
                    msj={msj}
                    ActualizarLista={ActualizarLista} 
                    />
            </div>
            <TablaVehiculos
                msj={msj}
                datos={listaVehiculos}
                ActualizarLista={ActualizarLista}
            />
        </Card>
    );
};
export default HomeVehiculos;