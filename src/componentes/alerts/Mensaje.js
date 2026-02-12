import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { Toast } from 'primereact/toast';

// Usamos forwardRef para que los padres puedan llamar a las funciones del Toast
const Mensaje = forwardRef((props, ref) => {
    const toast = useRef(null);

    useImperativeHandle(ref, () => ({
        exito(detalle) {
            toast.current.show({
                severity: 'success',
                summary: 'Éxito',
                detail: detalle,
                life: 3000
            });
        },
        error(detalle) {
            toast.current.show({
                severity: 'error',
                summary: 'Error',
                detail: detalle,
                life: 4000
            });
        },
        info(detalle) {
            toast.current.show({
                severity: 'info',
                summary: 'Información',
                detail: detalle,
                life: 3000
            });
        }
    }));

    return <Toast ref={toast} position="top-right" />;
});

export default Mensaje;