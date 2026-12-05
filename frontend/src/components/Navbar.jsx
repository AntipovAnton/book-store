import { Link } from "react-router";
import {
    HiMiniBars3CenterLeft,
    HiOutlineHeart,
    HiOutlineShoppingCart
} from "react-icons/hi2";

import { IoSearchOutline } from "react-icons/io5";
import { HiOutlineUser } from "react-icons/hi";

import { useState } from "react";
// import { useSelector } from "react-redux";
// import { useAuth } from "../context/AuthContext";

import avatarImg from "../assets/avatar.png";

const navigation = [
    { name: "Dashboard", href: "/user-dashboard" },
    { name: "Orders", href: "/orders" },
    { name: "Cart Page", href: "/cart" },
    { name: "Check Out", href: "/checkout" },
];

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // const cartItems = useSelector(
    //     (state) => state.cart.cartItems
    // );
    //
    // const { currentUser, logout } = useAuth();

    ///////////////////////////////////
    const currentUser = true;
    const cartItems = [];
    ///////////////////////////////////

    const token = localStorage.getItem("token");

    const handleLogOut = () => {
        // logout();
        setIsDropdownOpen(false);
    };

    return (
        <header className="mx-auto w-full max-w-layout px-4 py-6">
            <nav className="flex items-center justify-between gap-4">

                {/* Left side */}
                <div className="flex min-w-0 items-center gap-4 md:gap-16">

                    <Link to="/" aria-label="Home" className="shrink-0">
                        <HiMiniBars3CenterLeft className="size-6" />
                    </Link>

                    {/* Search input */}
                    <div className="relative w-40 min-w-0 sm:w-72">

                        <IoSearchOutline
                            className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2"
                        />

                        <input
                            type="search"
                            placeholder="Search here"
                            aria-label="Search"
                            className="w-full rounded-md bg-search py-2 pl-10 pr-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
                        />

                    </div>
                </div>

                {/* Right side */}
                <div className="flex shrink-0 items-center gap-2 md:gap-3">

                    {/* User */}
                    <div className="relative">
                        {currentUser ? (
                            <>
                                <button
                                    type="button"
                                    aria-label="User menu"
                                    aria-expanded={isDropdownOpen}
                                    onClick={() =>
                                        setIsDropdownOpen((prev) => !prev)
                                    }
                                    className="flex cursor-pointer items-center"
                                >
                                    <img
                                        src={avatarImg}
                                        alt="User avatar"
                                        className="size-7 rounded-full object-cover ring-2 ring-blue-500"
                                    />
                                </button>

                                {/* Dropdown */}
                                {isDropdownOpen && (
                                    <div className="absolute right-0 top-full z-40 mt-2 w-48 rounded-md bg-white shadow-lg">
                                        <ul className="py-2">
                                            {navigation.map((item) => (
                                                <li key={item.name}>
                                                    <Link
                                                        to={item.href}
                                                        onClick={() =>
                                                            setIsDropdownOpen(false)
                                                        }
                                                        className="block px-4 py-2 text-sm transition-colors hover:bg-gray-100"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}

                                            <li>
                                                <button
                                                    type="button"
                                                    onClick={handleLogOut}
                                                    className="block w-full cursor-pointer px-4 py-2 text-left text-sm transition-colors hover:bg-gray-100"
                                                >
                                                    Logout
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </>
                        ) : token ? (
                            <Link
                                to="/dashboard"
                                className="border-b-2 border-primary"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link to="/login" aria-label="Login">
                                <HiOutlineUser className="size-6" />
                            </Link>
                        )}
                    </div>

                    {/* Favorites */}
                    <button
                        type="button"
                        aria-label="Favorites"
                        className="hidden cursor-pointer transition-colors hover:text-favorite sm:block"
                    >
                        <HiOutlineHeart className="size-6" />
                    </button>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        aria-label={`Cart: ${cartItems.length} items`}
                        className="flex items-center gap-1 rounded-sm bg-primary px-2 py-1 transition-colors hover:bg-secondary hover:text-white sm:px-6"
                    >
                        <HiOutlineShoppingCart className="size-5" />

                        <span className="text-sm font-semibold">
                            {cartItems.length}
                        </span>
                    </Link>

                </div>
            </nav>
        </header>
    );
};

export default Navbar;
