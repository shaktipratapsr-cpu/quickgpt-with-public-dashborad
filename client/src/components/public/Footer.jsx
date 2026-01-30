import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    // Developer information (same as in AboutSection - centralized)
    const developer = {
        name: "Shakti Pratap Singh",
        github: "https://github.com/shaktipratapsr-cpu",
        linkedin: "https://www.linkedin.com/in/shakti-pratap-singh-05b330256/",
    };

    const footerLinks = {
        Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
        Company: ['About', 'Blog', 'Careers', 'Press'],
        Legal: ['Privacy', 'Terms', 'Cookie Policy', 'Contact'],
        Social: ['Twitter', 'Discord', 'GitHub', 'LinkedIn']
    };

    return (
        <footer className="bg-[#000000] border-t border-white/10">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                            QuickGPT
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Experience the power of AI conversations with security and simplicity.
                        </p>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-semibold mb-4">{category}</h4>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            onClick={(e) => e.preventDefault()}
                                            className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm space-y-4 md:space-y-0">
                    <div>
                        <p>
                            © {currentYear} QuickGPT. All rights reserved.
                        </p>
                        {/* Built by line - subtle developer credit */}
                        <p className="text-xs text-gray-500 mt-2">
                            Built by{' '}
                            <a
                                href={developer.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-purple-400 hover:text-purple-300 transition-colors duration-300 underline"
                            >
                                {developer.name}
                            </a>
                        </p>
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors duration-300">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:text-white transition-colors duration-300">
                            Terms of Service
                        </a>
                        <a href="#" className="hover:text-white transition-colors duration-300">
                            Cookie Settings
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
