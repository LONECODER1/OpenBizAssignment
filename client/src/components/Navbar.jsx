import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { menuItems } from "../constants";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeItem, setActiveItem] = useState("Home");

    const toggleDropdown = (label) => {
        setOpenDropdown(openDropdown === label ? null : label);
    };

    const handleItemClick = (item) => {
        setActiveItem(item);
    };

    return (
        <>
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up { animation: fadeInUp 0.2s ease-out; }
                .animate-mobile-menu { animation: fadeInUp 0.3s ease-out; }
                .hover-underline { position: relative; overflow: hidden; }
                .hover-underline::before {
                    content: ''; position: absolute; bottom: 0; left: 0;
                    width: 0; height: 2px; background-color: white;
                    transition: width 0.3s ease-in-out;
                }
                .hover-underline:hover::before { width: 100%; }
                .active-underline::after {
                    content: ''; position: absolute; bottom: 0; left: 0;
                    width: 100%; height: 2px; background-color: white;
                }
            `}</style>

            {/* Fixed Navbar */}
            <nav className="bg-[rgba(24,6,185,0.8)] text-white shadow-lg w-full fixed top-0 left-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68.45px]">
                    <div className="flex items-center justify-between h-full">
                        <div className="flex items-center space-x-3">
                            <img src={logo} className="h-[68.45px] px-[7.5px]" alt="logo" />
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden lg:flex items-center space-x-1">
                            {["Home", "NIC Code"].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    onClick={() => handleItemClick(item)}
                                    className={`
                                        px-3 py-2 text-[16px] hover-underline relative transition-all duration-300
                                        ${activeItem === item ? 'active-underline text-white' : 'text-[#FFFFFFB3]'}
                                    `}
                                >
                                    {item}
                                </a>
                            ))}

                            {menuItems.map((menu) => (
                                <div key={menu.label} className="relative">
                                    <button
                                        onClick={() => {
                                            toggleDropdown(menu.label);
                                            handleItemClick(menu.label);
                                        }}
                                        className={`
                                            flex items-center px-3 py-2 text-[16px] font-medium hover-underline relative transition-all duration-300
                                            ${activeItem === menu.label ? 'active-underline text-white' : 'text-[#FFFFFFB3]'}
                                        `}
                                    >
                                        {menu.label}
                                        <ChevronDown
                                            className={`ml-1 h-4 w-4 transition-transform duration-200 ${openDropdown === menu.label ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {openDropdown === menu.label && (
                                        <div className="absolute top-full left-0 mt-1 w-48 bg-white shadow-lg z-50 animate-fade-in-up overflow-hidden">
                                            {menu.items.map((sub) => (
                                                <a
                                                    key={sub}
                                                    href="#"
                                                    className="block px-4 py-2 text-sm text-gray-700 border-b border-gray-300 last:border-b-0 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150"
                                                >
                                                    {sub}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="px-3 py-2"
                            >
                                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu List View */}
                    {isMobileMenuOpen && (
                        <div className="lg:hidden bg-white text-black rounded-md mt-2 shadow-lg animate-mobile-menu overflow-hidden">
                            <ul className="divide-y divide-gray-200">
                                {["Home", "NIC Code"].map((item) => (
                                    <li key={item}>
                                        <a
                                            href="#"
                                            onClick={() => {
                                                handleItemClick(item);
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className={`block px-4 py-3 text-base font-medium transition-all duration-200 ${activeItem === item
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : 'hover:bg-gray-100'
                                                }`}
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}

                                {menuItems.map((menu) => (
                                    <li key={menu.label}>
                                        <details>
                                            <summary className="px-4 py-3 text-base font-medium cursor-pointer hover:bg-gray-100 flex justify-between items-center">
                                                {menu.label}
                                                <ChevronDown className="h-4 w-4" />
                                            </summary>
                                            <ul className="bg-gray-50">
                                                {menu.items.map((sub) => (
                                                    <li key={sub}>
                                                        <a
                                                            href="#"
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className="block px-6 py-2 text-sm hover:bg-gray-200"
                                                        >
                                                            {sub}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </details>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </nav>

            {/* Grey Section */}
            <div className="bg-[#F2F6F9] border-t border-indigo-300 mt-[68.45px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <h2 className="text-[26px] md:text-xl text-[#241b63] text-center">
                        UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
                    </h2>
                </div>
            </div>
        </>
    );
}
