import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeSection = () => {
    const navigate = useNavigate();

    return (
        <section id="home" className="min-h-screen bg-gradient-to-b from-[#242124] to-[#1a1518] text-white flex flex-col items-center justify-center px-4 py-20">
            <div className="max-w-4xl text-center space-y-8">
                {/* Main Headline */}
                <div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            AI Chat Made Simple
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300">
                        Experience the power of instant AI responses with a clean, intuitive interface
                    </p>
                </div>

                {/* Subheadline */}
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    QuickGPT brings you lightning-fast conversations, secure authentication, and a community-driven platform for sharing ideas. Join thousands of users already transforming their productivity.
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-4 justify-center flex-wrap pt-4">
                    <button 
                        onClick={() => navigate('/login')}
                        className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                        Get Started Free
                    </button>
                    <button 
                        onClick={() => navigate('/login')}
                        className="px-8 py-4 bg-transparent border-2 border-white rounded-lg font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300"
                    >
                        Learn More
                    </button>
                </div>

                {/* Stats/Social Proof */}
                <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/10">
                    <div>
                        <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            10K+
                        </p>
                        <p className="text-gray-400 text-sm md:text-base mt-2">Active Users</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            100K+
                        </p>
                        <p className="text-gray-400 text-sm md:text-base mt-2">Conversations</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            24/7
                        </p>
                        <p className="text-gray-400 text-sm md:text-base mt-2">Available</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeSection;
