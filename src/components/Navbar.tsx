// import { Link } from "react-router-dom";
import { Menu, X } from "@boxicons/react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <nav className="flex items-center justify-between bg-teal-300 px-6 py-4 lg:px-20 ">
                <h1 className="text-2xl font-[Lalezar] md:text-3xl xl:text-4xl">amyrdar</h1>

                {/* big screen menu */}
                <ul className="hidden space-x-4 md:flex text-lg">
                    <li>
                        <NavLink to="/" className={({isActive}: { isActive: boolean })=>` p-2 ${isActive ? 'border-b-2' : ''}`}>صفحه اصلی</NavLink>
                    </li>
                    <li>
                        <NavLink to="/AddArticle" className={({isActive}: { isActive: boolean })=>` p-2 ${isActive ? 'border-b-2' : ''}`}>ساخت مقاله</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({isActive}: { isActive: boolean })=>` p-2 ${isActive ? 'border-b-2' : ''}`}>درباره ما</NavLink>
                    </li>
                </ul>

                {/* small screen menu */}
                <button onClick={() => setIsOpen(true)} className="md:hidden cursor-pointer">
                    <Menu></Menu>
                </button>
                <div className={`shadow-xl w-0 overflow-hidden top-0 right-0 fixed bg-white h-screen z-50 flex flex-col gap-10 md:hidden transition-all duration-300 ${isOpen ? "w-full p-6 sm:w-[40%]" : ""}`}>
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-[Lalezar]">amyrdar</h1>
                        <button onClick={() => setIsOpen(false)} className="cursor-pointer">
                            <X></X>
                        </button>
                    </div>
                    <ul className="flex flex-col space-x-4 gap-2 md:flex">
                        <li>
                            <NavLink to="/" className={({isActive}: { isActive: boolean })=>` ${isActive ? 'text-black' : 'text-gray-600 '}`}>صفحه اصلی</NavLink>
                        </li>
                        <li>
                            <NavLink to="/AddArticle" className={({isActive}: { isActive: boolean })=>` ${isActive ? 'text-black' : 'text-gray-600 '}`}>ساخت مقاله</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={({isActive}: { isActive: boolean })=>` ${isActive ? 'text-black' : 'text-gray-600 '}`}>درباره ما</NavLink>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
}
export default Navbar;
