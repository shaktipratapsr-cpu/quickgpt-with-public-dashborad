import React from 'react';
import { useNavigate } from 'react-router-dom';

const CTASection = () => {
    const navigate = useNavigate();

    return (
        <section className="py-20 px-4 bg-gradient-to-b from-[#000000] to-[#1a1518]">
            <div className="max-w-4xl mx-auto">
                <div className="p-12 rounded-lg border border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                    <div className="text-center space-y-6">
                        {/* Heading */}
                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            Ready to Experience <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">QuickGPT?</span>
                        </h2>

                        {/* Description */}
                        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                            Join thousands of users who are already experiencing the power of intelligent conversations. 
                            Start your journey with QuickGPT today.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex gap-4 justify-center flex-wrap pt-4">
                            <button
                                onClick={() => navigate('/login')}
                                className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-lg text-white hover:shadow-2xl hover:scale-105 transition-all duration-300"
                            >
                                Get Started Free
                            </button>
                            <button
                                onClick={() => navigate('/login')}
                                className="px-10 py-4 bg-transparent border-2 border-white rounded-lg font-semibold text-lg text-white hover:bg-white hover:text-black transition-all duration-300"
                            >
                                Sign In
                            </button>
                        </div>

                        {/* Trust Badge */}
                        <p className="text-gray-500 text-sm pt-4">
                            ✓ Free to start • ✓ No credit card required • ✓ Cancel anytime
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
