import { Outlet } from 'react-router-dom';

import { Header } from '@/widgets/header';
import { Sidebar } from '@/widgets/sidebar';

export const AppLayout = () => {
    return (
        <div className="app-layout">
            <Sidebar />

            <div className="app-content">
                <Header />

                <main className="app-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
