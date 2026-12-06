import {Outlet} from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {AuthProvider} from './context/AuthContext';
import {useEffect, useState} from 'react';
import Loading from './components/Loading';


const App = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);

        // Cleanup timer
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return <Loading/>;
    }

    return (
        <div className="flex min-h-dvh flex-col">
            <AuthProvider>
                <Navbar/>

                <main className="mx-auto w-full max-w-layout flex-1 px-4">
                    <Outlet/>
                </main>
                <Footer/>
            </AuthProvider>
        </div>
    );
};

export default App;
