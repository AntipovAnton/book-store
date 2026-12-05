import { createBrowserRouter } from 'react-router'
import App from '../App.jsx'
import Home from "../pages/home/Home.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: 'orders',
                element: <h1>Orders</h1>,
            },
            {
                path: 'about',
                element: <h1>About</h1>,
            },
            {
                path: '*',
                element: <h1>404 Not Found</h1>,
            },
        ],
    },
])

export default router
