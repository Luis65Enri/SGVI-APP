import React from 'react';
import { Outlet } from 'react-router-dom';
import MenuNavegacion from '../paginas/menu/MenuNavegacion';

const MenuLayout = () => {
    return (
        <div className="flex h-screen overflow-hidden surface-100">
            <aside className="flex flex-column h-full bg-white shadow-1 border-none" style={{ width: '260px' }}>
                <div className="flex align-items-center justify-content-center p-5">
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-shield text-primary text-3xl"></i>
                        <span className="text-900 font-bold text-xl line-height-1 tracking-tight">SISTEMA</span>
                    </div>
                </div>
                <nav className="flex-1 px-3 overflow-y-auto">
                    <MenuNavegacion />
                </nav>
                <div className="p-3 border-top-1 border-100 mt-auto">
                    <div className="surface-50 p-2 border-round-xl flex align-items-center gap-2">
                        <div className="w-2rem h-2rem border-circle bg-primary-reverse flex justify-content-center align-items-center">
                            <i className="pi pi-user text-sm"></i>
                        </div>
                        <span className="text-sm font-medium text-700">Administrador</span>
                    </div>
                </div>
            </aside>
            <main className="flex-1 flex flex-column overflow-hidden">
                <div className="flex-1 overflow-y-auto lg:p-2">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MenuLayout;