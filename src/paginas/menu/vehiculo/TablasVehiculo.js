import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import ModalVehiculo from './ModalVehiculo';
import EliminarVehiculo from './EliminarVehiculo';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const TablaVehiculo = ({ datos, ActualizarLista, msj }) => {

    const accionesTemplate = (rowData) => {
        return (
            <div className="flex gap-2 justify-content-center">
                <ModalVehiculo
                    msj={msj}
                    datos={rowData}
                    ActualizarLista={ActualizarLista}
                />
                <EliminarVehiculo
                    datos={rowData}
                    ActualizarLista={ActualizarLista}
                />
            </div>
        );
    };

    return (
        <div className="card border-0 shadow-none">
            <DataTable
                value={datos}
                paginator
                rows={10}
                rowsPerPageOptions={[5, 10, 25, 50]}
                tableStyle={{ minWidth: '50rem' }}
                responsiveLayout="stack"
                breakpoint="960px"
                className="p-datatable-sm p-datatable-striped p-datatable-gridlines"
                emptyMessage="No se encontraron vehículos registrados."
            >
                <Column header="Acciones" body={accionesTemplate} style={{ width: '120px' }} textAlign="center" />
                <Column field="id" header="ID" sortable style={{ width: '70px' }} />
                <Column field="marca" header="Marca" sortable filter filterPlaceholder="Buscar marca" />
                <Column field="modelo" header="Modelo" sortable filter filterPlaceholder="Buscar modelo" />
                <Column field="placa" header="Placa" sortable filter filterPlaceholder="Buscar placa" />
                <Column field="anio" header="Año" sortable />
            </DataTable>
        </div>
    );
};

export default TablaVehiculo;