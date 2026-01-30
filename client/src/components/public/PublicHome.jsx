import React from 'react';
import { useNavigate } from 'react-router-dom';

const PublicHome = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#242124] to-[#000000] text-white flex flex-col items-center justify-center px-4">
            <div className="max-w-4xl text-center">
                <header className="mb-12">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        QuickGPT
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8">
                        Your AI-powered chat assistant for instant answers
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <button 
                            onClick={() => navigate('/login')}
                            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
                        >
                            Get Started
                        </button>
                        <button 
                            onClick={() => navigate('/login')}
                            className="px-8 py-4 bg-transparent border-2 border-white rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300"
                        >
                            Login
                        </button>
                    </div>
                </header>
                <section className="mt-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Experience AI Chat Like Never Before
                    </h2>
                    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                        Engage in intelligent conversations, get instant answers, and explore a community-driven AI experience. 
                        Join thousands of users already using QuickGPT for their daily tasks.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PublicHome;
