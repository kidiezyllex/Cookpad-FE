import { RouterProvider } from 'react-router-dom';
import LoadingProvider from '@/components/Common/LoadingProvider';
import { router } from './router';

export default function App() {
    return (
        <LoadingProvider>
            <RouterProvider router={router} />
        </LoadingProvider>
    );
}

