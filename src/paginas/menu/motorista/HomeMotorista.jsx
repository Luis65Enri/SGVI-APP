import React, { useState, useEffect, useRef } from 'react';
import { Card } from 'primereact/card';
import { AxiosPublico } from "../../../componentes/axios/Axios"; // Cambiado a Publico
import { MotoristasListar } from "../../../configuracion/apiUrls";
import TablaMotoristas from './TablaMotorista';
import ModalMotorista from './ModalMotorista';
import { mostraAlertaError } from "../../../componentes/alerts/sweetAlert";
import Mensaje from "../../../componentes/alerts/Mensaje";

const HomeMotoristas = () => {
    const msj = useRef(null);
    const [lista, setLista] = useState([]);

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
        fetchData(MotoristasListar, setLista, "Error al cargar la lista de motoristas");
    };

    useEffect(() => {
        ActualizarLista();
    }, []);

    return (
        <Card title="Gestión de Motoristas" className="shadow-2">
            <Mensaje ref={msj} />
            <div className="flex justify-content-end mb-4">
                <ModalMotorista
                    msj={msj}
                    ActualizarLista={ActualizarLista} 
                    />
            </div>
            <TablaMotoristas
                msj={msj}
                datos={lista}
                ActualizarLista={ActualizarLista} 
                />
        </Card>
    );
};

export default HomeMotoristas;