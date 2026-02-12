import React, { useEffect, useState } from "react";
import { Button } from 'primereact/button';
import { mostraAlertaError, mostraAlertaOk, mostraAlertaPregunta } from "../../../componentes/alerts/sweetAlert";
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { MotoristasEliminar } from "../../../configuracion/apiUrls";

const EliminarMotorista = ({ datos, ActualizarLista }) => {
    const [eliminar, setEliminar] = useState(false);

    useEffect(() => {
        if (eliminar) {
            const ejecutar = async () => {
                try {
                    await AxiosPublico.delete(`${MotoristasEliminar}?id=${datos.id}`);
                    ActualizarLista();
                    mostraAlertaOk("Motorista eliminado correctamente");
                } catch (er) {
                    console.error(er);
                    mostraAlertaError("No se pudo eliminar al motorista. Es posible que tenga entregas o registros asociados.");
                }
            };
            ejecutar();
            setEliminar(false);
        }
    }, [eliminar, datos.id, ActualizarLista]);

    return (
        <Button
            icon="pi pi-trash"
            className="p-button-danger p-button-sm"
            tooltip="Eliminar Motorista"
            tooltipOptions={{ position: 'top' }}
            onClick={() => mostraAlertaPregunta(
                setEliminar,
                `¿Está seguro de eliminar a ${datos.primerNombre} ${datos.primerApellido}?`,
                "question"
            )}
        />
    );
}

export default EliminarMotorista;