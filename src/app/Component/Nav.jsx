"use client"
import { useState } from "react";
import Link from "next/link";

export default function Nav() {

    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


    const toggleAboutMenu = () => {
        setIsAboutOpen(!isAboutOpen);
        setIsContactOpen(false);
    };

    const toggleContactMenu = () => {
        setIsContactOpen(!isContactOpen);
        setIsAboutOpen(false);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className="flex items-center space-x-8">
            <div className="relative">
                <button
                    onClick={toggleAboutMenu}
                    className="hidden md:flex items-center space-x-8 text-lg text-black hover:underline font-[montserrat]">
                    About
                </button>

                {isAboutOpen && (
                    <ul className="absolute mt-2 w-48 bg-white rounded-md shadow-xl z-10 p-2">
                        <li>
                            <Link href="/About/artworks" className="block p-2 text-base font-[montserrat] text-gray-700 hover:bg-gray-100 rounded-md">
                                Art works
                            </Link>
                        </li>
                        <li>
                            <Link href="/About/quotes" className="block p-2 text-base font-[montserrat] text-gray-700 hover:bg-gray-100 rounded-md">
                                Quotes
                            </Link>
                        </li>
                    </ul>
                )}
            </div>

            <div className="relative">
                <button
                    onClick={toggleContactMenu}
                    className="hidden md:flex items-center space-x-8 text-lg text-black hover:underline font-[montserrat]"
                >
                    Contact
                </button>
                {isContactOpen && (
                    <ul className="absolute mt-2 w-48 bg-white rounded-md shadow-xl z-10 p-2">
                        <li>
                            <Link href="/Contact/Charlotte" className="block font-[montserrat] p-2 text-base text-gray-700 hover:bg-gray-100 rounded-md">
                                Charlotte
                            </Link>
                        </li>
                    </ul>
                )}
            </div>

            {/* i asked gemini help me do togglemobilemenu */}
            <button onClick={toggleMobileMenu} className="md:hidden z-20 text-3xl text-black">
                {isMobileMenuOpen ? '×' : '≡'}
            </button>

            {isMobileMenuOpen && (
                <ul className="absolute top-0 left-0 w-full h-screen bg-white flex flex-col items-center justify-center space-y-8 md:hidden z-10">
                    <li>
                        <Link href="/About/Artwork" className="text-4xl text-black font-montserrat" onClick={toggleMobileMenu}>
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="text-4xl text-black font-montserrat" onClick={toggleMobileMenu}>
                            Contact
                        </Link>
                    </li>
                </ul>
            )}
        </nav>

    )


}