import React from 'react';

const FeaturesSection = () => {
    const features = [
        {
            title: 'Instant AI Responses',
            description: 'Get lightning-fast answers powered by advanced AI technology. No delays, no waiting.',
            icon: '⚡'
        },
        {
            title: 'Clean Chat Experience',
            description: 'Intuitive interface designed for seamless conversations. Organize your thoughts effortlessly.',
            icon: '✨'
        },
        {
            title: 'Secure & Private',
            description: 'Your conversations are protected with enterprise-grade encryption and secure authentication.',
            icon: '🔒'
        },
        {
            title: 'Community Powered',
            description: 'Share discoveries with our vibrant community. Explore ideas shared by thousands of users.',
            icon: '🌍'
        },
        {
            title: 'Flexible Pricing',
            description: 'Start free, upgrade when you need more. Transparent pricing with no hidden charges.',
            icon: '💳'
        },
        {
            title: 'Always Evolving',
            description: 'We continuously improve with new features and updates based on user feedback.',
            icon: '🚀'
        }
    ];

    return (
        <section id="features" className="py-20 px-4 bg-gradient-to-b from-[#1a1518] to-[#000000]">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Why Choose <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">QuickGPT?</span>
                    </h2>
                    <p className="text-gray-400 text-lg">Everything you need for intelligent conversations</p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:bg-white/10 transition-all duration-300 hover:border-purple-500/50 hover:scale-105 group"
                        >
                            {/* Icon */}
                            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-semibold text-white mb-3">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
