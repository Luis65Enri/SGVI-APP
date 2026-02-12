import React, { useState } from "react";
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputTextarea } from 'primereact/inputtextarea';
import { AxiosPublico } from "../../../componentes/axios/Axios";
import { RegistrosGuardar } from "../../../configuracion/apiUrls";

const ModalRegistro = ({ ActualizarLista, vehiculos, motoristas, msj }) => {
    const [visible, setVisible] = useState(false);
    const [vehiculoId, setVehiculoId] = useState(null);
    const [motoristaId, setMotoristaId] = useState(null);
    const [tipo, setTipo] = useState('Entrada');
    const [km, setKm] = useState(0);
    const [observaciones, setObservaciones] = useState('');

    const limpiarCampos = () => {
        setVehiculoId(null);
        setMotoristaId(null);
        setTipo('Entrada');
        setKm(0);
        setObservaciones('');
    };

    const guardar = async () => {
        if (!vehiculoId || !motoristaId) {
            return msj.current.error("Seleccione vehículo y motorista");
        }

        try {
            const payload = {
                vehiculoId,
                motoristaId,
                tipo,
                kilometraje: km,
                observaciones: observaciones || null, 
                fecha: new Date().toISOString().split('T')[0]
            };

            await AxiosPublico.post(RegistrosGuardar, payload);
            ActualizarLista();
            setVisible(false);
            msj.current.exito("¡Guardado correctamente!");
            limpiarCampos();
        } catch (e) {
            const errorServidor = e.response?.data?.[0]?.msg || "Error al procesar";
            msj.current.error(errorServidor);
        }
    };

    return (
        <>
            <Button label="Nuevo Registro" icon="pi pi-plus" onClick={() => setVisible(true)} className="p-button-success" />
            <Dialog
                header="Registrar Movimiento"
                visible={visible}
                onHide={() => setVisible(false)}
                style={{ width: '450px' }}
                footer={<Button label="Guardar" icon="pi pi-save" onClick={guardar} className="p-button-primary" />}
            >
                <div className="flex flex-column gap-3 mt-2">
                    <div className="p-field">
                        <label className="block mb-1">Vehículo (Placa)</label>
                        <Dropdown value={vehiculoId} options={vehiculos} onChange={(e) => setVehiculoId(e.value)}
                            optionLabel="placa" optionValue="id" placeholder="Seleccione Vehículo" className="w-full" filter />
                    </div>

                    <div className="p-field">
                        <label className="block mb-1">Motorista</label>
                        <Dropdown value={motoristaId} options={motoristas} onChange={(e) => setMotoristaId(e.value)}
                            optionLabel="primerNombre" optionValue="id" placeholder="Seleccione Motorista" className="w-full" filter />
                    </div>

                    <div className="flex gap-3">
                        <div className="p-field flex-1">
                            <label className="block mb-1">Tipo</label>
                            <Dropdown value={tipo} options={['Entrada', 'Salida']} onChange={(e) => setTipo(e.value)} className="w-full" />
                        </div>
                        <div className="p-field flex-1">
                            <label className="block mb-1">Kilometraje</label>
                            <InputNumber value={km} onValueChange={(e) => setKm(e.value)} mode="decimal" min={0} className="w-full" suffix=" km" />
                        </div>
                    </div>

                    <div className="p-field">
                        <label className="block mb-1">Observaciones (Opcional)</label>
                        <InputTextarea
                            value={observaciones}
                            onChange={(e) => setObservaciones(e.target.value)}
                            rows={3}
                            autoResize
                            className="w-full"
                            placeholder="Detalles adicionales del viaje..."
                            maxLength={255} 
                        />
                        <small className="text-right block">{observaciones.length}/255</small>
                    </div>
                </div>
            </Dialog>
        </>
    );
};

export default ModalRegistro;