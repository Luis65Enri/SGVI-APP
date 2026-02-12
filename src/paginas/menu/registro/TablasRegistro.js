import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

const TablaRegistro = ({ datos }) => {

    const tipoTemplate = (rowData) => {
        const esEntrada = rowData.tipo?.toLowerCase() === 'entrada';
        return (
            <span className={`p-tag p-tag-${esEntrada ? 'success' : 'warning'}`}>
                {rowData.tipo?.toUpperCase()}
            </span>
        );
    };

    const vehiculoTemplate = (rowData) => {
        return rowData.Vehiculo ? (
            <span><i className="pi pi-car mr-2 text-muted"></i>{rowData.Vehiculo.placa}</span>
        ) : <span className="text-danger">N/D</span>;
    };

    const motoristaTemplate = (rowData) => {
        return rowData.Motoristum ? (
            `${rowData.Motoristum.primerNombre} ${rowData.Motoristum.primerApellido}`
        ) : <span className="p-error">N/D</span>;
    };

    const kilometrajeTemplate = (rowData) => {
        return (
            <div className="text-right w-100">
                <b>{Number(rowData.kilometraje).toLocaleString()} km</b>
            </div>
        );
    };

    return (
        <div className="card border-0 shadow-none">
            <DataTable
                value={datos}
                paginator
                rows={10}
                rowsPerPageOptions={[10, 20, 50]}
                sortField="createdAt"
                sortOrder={-1}
                className="p-datatable-sm p-datatable-striped p-datatable-gridlines"
                emptyMessage="No hay movimientos registrados."
            >
                <Column field="fecha" header="Fecha" sortable textAlign="center" />
                <Column header="Tipo" body={tipoTemplate} textAlign="center" style={{ width: '100px' }} />
                <Column header="Vehículo" body={vehiculoTemplate} sortable filter filterField="Vehiculo.placa" />
                <Column header="Motorista" body={motoristaTemplate} sortable filter filterField="Motorista.primerNombre" />
                <Column header="Kilometraje" body={kilometrajeTemplate} sortable />
                <Column field="observaciones" header="Observaciones" />
            </DataTable>
        </div>
    );
};

export default TablaRegistro;