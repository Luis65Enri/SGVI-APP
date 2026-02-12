import React, { useEffect, useState } from "react";
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { mostraAlertaError, mostraAlertaOk } from "../../../componentes/alerts/sweetAlert";
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { VehiculosGuardar, VehiculosEditar } from "../../../configuracion/apiUrls";

const ModalVehiculo = ({ datos, ActualizarLista, msj }) => {
    const [visible, setVisible] = useState(false);
    const [marca, setMarca] = useState('');
    const [modelo, setModelo] = useState('');
    const [placa, setPlaca] = useState('');
    const [anio, setAnio] = useState('');

    useEffect(() => {
        if (visible && datos) {
            setMarca(datos.marca || '');
            setModelo(datos.modelo || '');
            setPlaca(datos.placa || '');
            setAnio(datos.anio || '');
        } else if (visible && !datos) {
            setMarca(''); setModelo(''); setPlaca(''); setAnio('');
        }
    }, [visible, datos]);

    const guardar = async () => {
        try {
            const payload = { marca, modelo, placa, anio };

            if (datos?.id) {
                await AxiosPublico.put(`${VehiculosEditar}?id=${datos.id}`, payload);
            } else {
                await AxiosPublico.post(VehiculosGuardar, payload);
            }

            ActualizarLista();
            setVisible(false);
            msj.current.exito("¡Guardado correctamente!");
        } catch (e) {
            const errorServidor = e.response?.data?.[0]?.msg || "Error al procesar";
            msj.current.error(errorServidor);
        }
    };

    const footer = (
        <div>
            <Button label="Cancelar" icon="pi pi-times" onClick={() => setVisible(false)} className="p-button-text" />
            <Button label="Guardar" icon="pi pi-check" onClick={guardar} />
        </div>
    );

    return (
        <>
            <Button
                label={datos ? "" : "Nuevo Vehículo"}
                icon={datos ? "pi pi-pencil" : "pi pi-plus"}
                className={datos ? "p-button-warning p-button-sm mb-3" : "p-button-primary mb-3"}
                onClick={() => setVisible(true)}
            />
            <Dialog header={datos ? "Editar Vehículo" : "Nuevo Vehículo"} visible={visible} style={{ width: '350px' }} footer={footer} onHide={() => setVisible(false)}>
                <div className="flex flex-column gap-3 mt-2">
                    <div className="p-field">
                        <label className="block mb-1">Marca</label>
                        <InputText value={marca} onChange={(e) => setMarca(e.target.value)} className="w-full" />
                    </div>
                    <div className="p-field">
                        <label className="block mb-1">Modelo</label>
                        <InputText value={modelo} onChange={(e) => setModelo(e.target.value)} className="w-full" />
                    </div>
                    <div className="p-field">
                        <label className="block mb-1">Placa</label>
                        <InputText value={placa} onChange={(e) => setPlaca(e.target.value)} className="w-full" />
                    </div>
                    <div className="p-field">
                        <label className="block mb-1">Año</label>
                        <InputText keyfilter="int" value={anio} onChange={(e) => setAnio(e.target.value)} className="w-full" />
                    </div>
                </div>
            </Dialog>
        </>
    );
};

export default ModalVehiculo;