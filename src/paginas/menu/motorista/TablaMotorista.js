import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import ModalMotorista from './ModalMotorista';
import EliminarMotorista from './EliminarMotorista';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const TablaMotoristas = ({ datos, token, setLista, ActualizarLista, msj }) => {

    const accionesTemplate = (rowData) => {
        return (
            <div className="flex gap-2 justify-content-center">
                <ModalMotorista
                    msj={msj}
                    datos={rowData}
                    token={token}
                    setLista={setLista}
                    ActualizarLista={ActualizarLista}
                />
                <EliminarMotorista
                    datos={rowData}
                    ActualizarLista={ActualizarLista}
                />
            </div>
        );
    };

    const nombreCompletoTemplate = (rowData) => {
        return `${rowData.primerNombre} ${rowData.primerApellido || ''}`;
    };

    return (
        <div className="card border-0 shadow-none">
            <DataTable
                value={datos}
                paginator
                rows={10}
                rowsPerPageOptions={[5, 10, 25]}
                className="p-datatable-sm p-datatable-striped p-datatable-gridlines"
                emptyMessage="No se encontraron motoristas registrados."
            >
                <Column header="Acciones" body={accionesTemplate} style={{ width: '100px' }} textAlign="center" />
                <Column field="id" header="ID" sortable style={{ width: '70px' }} />
                <Column field="dni" header="DNI / Identificación" sortable filter filterPlaceholder="Buscar por DNI" />
                <Column header="Nombre Completo" body={nombreCompletoTemplate} sortable filter filterField="primerNombre" />
            </DataTable>
        </div>
    );
};

export default TablaMotoristas;