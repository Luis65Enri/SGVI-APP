import React from 'react';
import { PanelMenu } from 'primereact/panelmenu';
import { useNavigate } from 'react-router-dom';

const MenuNavegacion = () => {
    const navigate = useNavigate();

    const items = [
        {
            label: 'Vehículos',
            icon: 'pi pi-car',
            command: () => navigate('/app/admin/vehiculos')
        },
        {
            label: 'Motoristas',
            icon: 'pi pi-users',
            command: () => navigate('/app/admin/motoristas')
        },
        {
            label: 'Entradas / Salidas',
            icon: 'pi pi-directions',
            command: () => navigate('/app/admin/registros')
        },
    ];

    return (
        <PanelMenu model={items} className="w-full border-none" />
    );
};

export default MenuNavegacion;