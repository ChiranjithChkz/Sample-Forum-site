import React from 'react';
import { FaFacebook } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer
            className="
                mt-[20px]
                md:mt-0
                footer 
                footer-center 
                text-white
                bg-gradient-to-br from-green-500 via-cyan-400 to-blue-600
                px-4 py-6
                md:px-10 md:py-10
            "
        >
            <nav className="w-full">
                <a
                    href="#################"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        flex items-center justify-center
                        gap-2
                        text-sm md:text-base
                        hover:text-gray-200
                        transition
                    "
                >
                    <FaFacebook className="text-xl md:text-2xl" />
                    <span className="font-semibold text-center">
                        Anynomous Students Forum, CUET
                    </span>
                </a>
            </nav>
        </footer>
    );
};

export default Footer;
