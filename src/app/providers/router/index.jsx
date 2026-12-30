import { createBrowserRouter } from 'react-router-dom';

import { PostDetailsPage } from '@/pages/post-details';
import { AppLayout } from '@/app/layouts/AppLayout';
import { DashboardPage } from '@/pages/dashboard';
import { PostsPage } from '@/pages/posts';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />,
            },
            {
                path: 'posts',
                element: <PostsPage />,
            },
            {
                path: "posts/:postId",
                element: <PostDetailsPage />,
            }
        ],
    },
]);
