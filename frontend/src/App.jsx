import { Outlet } from "react-router";
import Navbar from "./components/Navbar";
// import Footer from "../components/Footer";

const Layout = () => {
    return (
        <div className="flex min-h-dvh flex-col">

            <Navbar />

            <main className="mx-auto w-full max-w-layout flex-1 px-4">
                <Outlet />
            </main>

            {/*<Footer />*/}

        </div>
    );
};

export default Layout;
