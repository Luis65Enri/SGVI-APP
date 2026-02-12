import React, { useState, useEffect, useRef} from 'react';
import { Card } from 'primereact/card';
import { Calendar } from 'primereact/calendar';
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { RegistrosListar, VehiculosListar, MotoristasListar } from "../../../configuracion/apiUrls";
import TablaRegistros from './TablasRegistro';
import ModalRegistro from './ModalRegistro';
import { mostraAlertaError } from "../../../componentes/alerts/sweetAlert";
import Mensaje from "../../../componentes/alerts/Mensaje";

const HomeRegistros = () => {
    const msj = useRef(null);
    const [listaRegistros, setListaRegistros] = useState([]);
    const [vehiculos, setVehiculos] = useState([]);
    const [motoristas, setMotoristas] = useState([]);
    const [fechaFiltro, setFechaFiltro] = useState(null);

    const fetchData = async (url, setData, errorMsg) => {
        try {
            const response = await AxiosPublico.get(url);
            setData(response.data);
        } catch (error) {
            mostraAlertaError(errorMsg);
        }
    };

    const cargarDatosCargandoTodo = () => {
        fetchData(RegistrosListar, setListaRegistros, "Error al cargar registros");
        fetchData(VehiculosListar, setVehiculos, "Error al cargar vehículos");
        fetchData(MotoristasListar, setMotoristas, "Error al cargar motoristas");
    };

    useEffect(() => {
        cargarDatosCargandoTodo();
    }, []);

    const filtrarPorFecha = async (fecha) => {
        setFechaFiltro(fecha);
        const fechaFormateada = fecha ? fecha.toISOString().split('T')[0] : '';
        fetchData(`${RegistrosListar}?fecha=${fechaFormateada}`, setListaRegistros, "Error al filtrar");
    };

    return (
        <Card title="Control de Movimientos" className="shadow-2">
            <Mensaje ref={msj} />
            <div className="flex justify-content-between align-items-center mb-4 gap-3">
                <Calendar
                    value={fechaFiltro}
                    onChange={(e) => filtrarPorFecha(e.value)}
                    placeholder="Filtrar por fecha"
                    showIcon
                    dateFormat="yy-mm-dd"
                />
                <ModalRegistro
                    msj={msj}
                    ActualizarLista={cargarDatosCargandoTodo}
                    vehiculos={vehiculos}
                    motoristas={motoristas}
                />
            </div>
            <TablaRegistros
                datos={listaRegistros}
                ActualizarLista={cargarDatosCargandoTodo}
                msj={msj}
            />
        </Card>
    );
};

export default HomeRegistros;