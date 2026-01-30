import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PublicNavbar = ({ onNavClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'Features', id: 'features' },
        { name: 'About', id: 'about' },
        { name: 'Contact', id: 'contact' }
    ];

    const handleNavClick = (id) => {
        onNavClick(id);
        setIsMenuOpen(false);
    };

    return (
        <nav className="sticky top-0 z-50 bg-gradient-to-b from-[#242124] to-transparent backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <div 
                    onClick={() => {
                        handleNavClick('home');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity"
                >
                    QuickGPT
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {link.name}
                        </button>
                    ))}
                </div>

                {/* Desktop Buttons */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={() => navigate('/login')}
                        className="px-6 py-2 text-white border border-gray-500 rounded-lg hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate('/login')}
                        className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
                    >
                        Get Started
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden text-white text-2xl"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-gradient-to-b from-[#242124] to-[#1a1518] border-t border-white/10">
                    <div className="px-4 py-4 space-y-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleNavClick(link.id)}
                                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded transition-all duration-300"
                            >
                                {link.name}
                            </button>
                        ))}
                        <button
                            onClick={() => {
                                navigate('/login');
                                setIsMenuOpen(false);
                            }}
                            className="block w-full px-4 py-2 text-white border border-gray-500 rounded hover:bg-white/10 transition-all duration-300 mt-4"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => {
                                navigate('/login');
                                setIsMenuOpen(false);
                            }}
                            className="block w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded text-white font-semibold hover:shadow-lg transition-all duration-300"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default PublicNavbar;
