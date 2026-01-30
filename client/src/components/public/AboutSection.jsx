import React from 'react';

const AboutSection = () => {
    // Developer/Owner information (centralized for easy updates)
    const developer = {
        name: "Shakti Pratap Singh",
        role: "Intern at NIIT, Gurgaon",
        description: "Passionate developer crafting innovative solutions with modern web technologies. Building intelligent applications and exploring the possibilities of AI. Dedicated to creating seamless user experiences.",
        github: "https://github.com/shaktipratapsr-cpu",
        linkedin: "https://www.linkedin.com/in/shakti-pratap-singh-05b330256/",
    };

    return (
        <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#000000] to-[#1a1518]">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">QuickGPT</span>
                    </h2>
                </div>

                {/* Content */}
                <div className="space-y-8 text-gray-300">
                    {/* Mission */}
                    <div className="p-8 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent">
                        <h3 className="text-2xl font-semibold text-white mb-4">Our Mission</h3>
                        <p className="text-lg leading-relaxed">
                            QuickGPT was built with a simple mission: to make advanced AI conversations accessible to everyone. 
                            We believe that technology should empower people, not complicate their lives. Our platform combines 
                            cutting-edge AI technology with an intuitive interface to create the perfect balance of power and simplicity.
                        </p>
                    </div>

                    {/* What We Do */}
                    <div className="p-8 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent">
                        <h3 className="text-2xl font-semibold text-white mb-4">What We Do</h3>
                        <p className="text-lg leading-relaxed mb-4">
                            QuickGPT provides a seamless platform for AI-powered conversations. Whether you're looking for 
                            instant answers, creative inspiration, or productive collaboration, QuickGPT is here to help.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <span className="text-purple-500 font-bold mt-1">✓</span>
                                <span>Fast and reliable AI responses</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-500 font-bold mt-1">✓</span>
                                <span>Secure conversations with enterprise encryption</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-500 font-bold mt-1">✓</span>
                                <span>Community features for sharing and discovery</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-500 font-bold mt-1">✓</span>
                                <span>Flexible credit system with fair pricing</span>
                            </li>
                        </ul>
                    </div>

                    {/* Our Values */}
                    <div className="p-8 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent">
                        <h3 className="text-2xl font-semibold text-white mb-6">Our Values</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <p className="text-purple-400 font-semibold mb-2">Accessibility</p>
                                <p>Making AI technology available to everyone, regardless of technical background.</p>
                            </div>
                            <div>
                                <p className="text-blue-400 font-semibold mb-2">Security</p>
                                <p>Protecting user data with industry-leading encryption and privacy standards.</p>
                            </div>
                            <div>
                                <p className="text-pink-400 font-semibold mb-2">Community</p>
                                <p>Building a supportive ecosystem where users can learn and grow together.</p>
                            </div>
                        </div>
                    </div>

                    {/* Built By / Developer Info */}
                    <div className="p-8 rounded-lg border border-purple-500/30 bg-gradient-to-br from-purple-900/10 to-transparent">
                        <h3 className="text-2xl font-semibold text-white mb-4">Built By</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-lg font-semibold text-white">{developer.name}</p>
                                <p className="text-purple-400 text-sm mb-2">{developer.role}</p>
                                <p className="text-gray-400 leading-relaxed">{developer.description}</p>
                            </div>

                            {/* Developer Links */}
                            <div className="flex gap-4 pt-4">
                                <a
                                    href={developer.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 border border-white/20 text-gray-300 hover:text-white hover:border-white/40 transition-all duration-300 text-sm"
                                >
                                    <span>🔗</span> GitHub
                                </a>
                                <a
                                    href={developer.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 border border-white/20 text-gray-300 hover:text-white hover:border-white/40 transition-all duration-300 text-sm"
                                >
                                    <span>💼</span> LinkedIn
                                </a>
                            </div>

                            {/* Note for easy updates */}
                            <p className="text-xs text-gray-500 pt-2">
                                💡 Tip: Update developer info in the `developer` object at the top of this component
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
