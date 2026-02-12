import React from 'react';
import routes from './rutas/routes';
import { RouterProvider } from 'react-router-dom';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';

function App() {
    return (
        <RouterProvider router={routes} />
    );
}

export default App;