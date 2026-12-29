import { createBrowserRouter } from 'react-router-dom';

import AppLayout from '@/app/layouts/AppLayout';
import DashboardPage from '@/pages/dashboard';

const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />,
            },
        ],
    },
]);

export default router;
