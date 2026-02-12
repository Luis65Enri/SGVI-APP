import React, { useEffect, useState } from "react";
import { Button } from 'primereact/button';
import { mostraAlertaError, mostraAlertaOk, mostraAlertaPregunta } from "../../../componentes/alerts/sweetAlert";
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { VehiculosEliminar } from "../../../configuracion/apiUrls";

const EliminarVehiculo = ({ datos, ActualizarLista }) => {
    const [eliminar, setEliminar] = useState(false);

    useEffect(() => {
        if (eliminar) {
            const ejecutar = async () => {
                try {
                    await AxiosPublico.delete(`${VehiculosEliminar}?id=${datos.id}`);
                    ActualizarLista();
                    mostraAlertaOk("Registro eliminado correctamente");
                } catch (er) {
                    console.error(er);
                    mostraAlertaError("No se pudo eliminar el vehículo. Verifique si tiene registros asociados.");
                }
            };
            ejecutar();
            setEliminar(false);
        }
    }, [eliminar, datos.id, ActualizarLista]);

    return (
        <Button
            icon="pi pi-trash"
            className="p-button-danger p-button-sm mb-3"
            tooltip="Eliminar Vehículo"
            tooltipOptions={{ position: 'top' }}
            onClick={() => mostraAlertaPregunta(
                setEliminar,
                `¿Está seguro de eliminar el vehículo con placa ${datos.placa}?`,
                "question"
            )}
        />
    );
}

export default EliminarVehiculo;