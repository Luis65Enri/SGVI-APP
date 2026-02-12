import React, { useEffect, useState } from "react";
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { AxiosPrivado } from "../../../componentes/axios/Axios";
import { MotoristasGuardar, MotoristasEditar } from "../../../configuracion/apiUrls";

const ModalMotorista = ({ datos, token, ActualizarLista, msj }) => {
    const [visible, setVisible] = useState(false);
    const [primerNombre, setPrimerNombre] = useState('');
    const [segundoNombre, setSegundoNombre] = useState('');
    const [primerApellido, setPrimerApellido] = useState('');
    const [segundoApellido, setSegundoApellido] = useState('');
    const [dni, setDni] = useState('');
    const [licencia, setLicencia] = useState('');
    const [telefono, setTelefono] = useState('');
    const [estado, setEstado] = useState('Activo');

    const opcionesEstado = [
        { label: 'Activo', value: 'Activo' },
        { label: 'Inactivo', value: 'Inactivo' }
    ];

    useEffect(() => {
        if (visible && datos) {
            setPrimerNombre(datos.primerNombre || '');
            setSegundoNombre(datos.segundoNombre || '');
            setPrimerApellido(datos.primerApellido || '');
            setSegundoApellido(datos.segundoApellido || '');
            setDni(datos.dni || '');
            setLicencia(datos.licencia || '');
            setTelefono(datos.telefono || '');
            setEstado(datos.estado || 'Activo');
        } else if (visible && !datos) {
            setPrimerNombre('');
            setSegundoNombre('');
            setPrimerApellido('');
            setSegundoApellido('');
            setDni('');
            setLicencia('');
            setTelefono('');
            setEstado('Activo');
        }
    }, [visible, datos]);

    const guardar = async () => {
        try {
            const payload = {
                primerNombre, segundoNombre,
                primerApellido, segundoApellido,
                dni, licencia, telefono, estado
            };

            AxiosPrivado.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            if (datos?.id) {
                await AxiosPrivado.put(`${MotoristasEditar}?id=${datos.id}`, payload);
            } else {
                await AxiosPrivado.post(MotoristasGuardar, payload);
            }

            ActualizarLista();
            setVisible(false);
            msj.current.exito("¡Guardado correctamente!");
        } catch (e) {
            const errorServidor = e.response?.data?.[0]?.msg || "Error al procesar";
            msj.current.error(errorServidor);
        }
    };

    return (
        <>
            <Button
                icon={datos ? "pi pi-pencil" : "pi pi-plus"}
                label={datos ? "" : "Nuevo Motorista"}
                className={datos ? "p-button-warning p-button-sm" : "p-button-info"}
                onClick={() => setVisible(true)}
            />
            <Dialog
                header="Datos del Motorista"
                visible={visible}
                style={{ width: '50vw' }}
                onHide={() => setVisible(false)}
                footer={<Button label="Guardar" onClick={guardar} icon="pi pi-save" className="p-button-success" />}
            >
                <div className="grid p-fluid">
                    <div className="col-12 md:col-6 field">
                        <label>Primer Nombre*</label>
                        <InputText value={primerNombre} onChange={(e) => setPrimerNombre(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-6 field">
                        <label>Segundo Nombre</label>
                        <InputText value={segundoNombre} onChange={(e) => setSegundoNombre(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-6 field">
                        <label>Primer Apellido*</label>
                        <InputText value={primerApellido} onChange={(e) => setPrimerApellido(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-6 field">
                        <label>Segundo Apellido</label>
                        <InputText value={segundoApellido} onChange={(e) => setSegundoApellido(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-4 field">
                        <label>DNI*</label>
                        <InputText value={dni} onChange={(e) => setDni(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-4 field">
                        <label>Licencia</label>
                        <InputText value={licencia} onChange={(e) => setLicencia(e.target.value)} />
                    </div>
                    <div className="col-12 md:col-4 field">
                        <label>Teléfono</label>
                        <InputText value={telefono} onChange={(e) => setTelefono(e.target.value)} />
                    </div>
                    <div className="col-12 field">
                        <label>Estado</label>
                        <Dropdown value={estado} options={opcionesEstado} onChange={(e) => setEstado(e.value)} placeholder="Seleccione un estado" />
                    </div>
                </div>
            </Dialog>
        </>
    );
};

export default ModalMotorista;