import React, { useState } from 'react';
import toast from 'react-hot-toast';

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    // Developer contact info (optional)
    const developerEmail = "Shaktipratapsr@gmail.com";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validate form
        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            toast.error('Please fill in all fields');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error('Please enter a valid email');
            return;
        }

        // Display success message (UI-only, no backend submission yet)
        toast.success('Message received! We\'ll get back to you soon.');
        
        // Reset form
        setFormData({
            name: '',
            email: '',
            message: ''
        });
    };

    return (
        <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#1a1518] to-[#000000]">
            <div className="max-w-2xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                        Get in <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
                    </h2>
                    <p className="text-gray-400 text-lg">Have questions? We'd love to hear from you.</p>
                </div>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="p-8 rounded-lg border border-white/10 bg-gradient-to-br from-white/5 to-transparent space-y-6">
                    {/* Name Field */}
                    <div>
                        <label className="block text-white font-semibold mb-2">Your Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white/15 transition-all duration-300"
                        />
                    </div>

                    {/* Email Field */}
                    <div>
                        <label className="block text-white font-semibold mb-2">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white/15 transition-all duration-300"
                        />
                    </div>

                    {/* Message Field */}
                    <div>
                        <label className="block text-white font-semibold mb-2">Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Your message here..."
                            rows="5"
                            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:bg-white/15 transition-all duration-300 resize-none"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold text-white hover:shadow-lg hover:scale-105 transition-all duration-300"
                    >
                        Send Message
                    </button>

                    {/* Info Text */}
                    <p className="text-center text-gray-500 text-sm">
                        We typically respond within 24 hours. Thank you for reaching out!
                    </p>
                </form>

                {/* Alternative Contact Methods */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <div className="p-6 rounded-lg border border-white/10 bg-white/5 text-center">
                        <p className="text-2xl mb-2">📧</p>
                        <p className="text-white font-semibold mb-2">Email</p>
                        <a 
                            href={`mailto:${developerEmail}`}
                            className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                        >
                            {developerEmail}
                        </a>
                    </div>
                    <div className="p-6 rounded-lg border border-white/10 bg-white/5 text-center">
                        <p className="text-2xl mb-2">💬</p>
                        <p className="text-white font-semibold mb-2">Live Chat</p>
                        <p className="text-gray-400 text-sm">Available during business hours</p>
                    </div>
                    <div className="p-6 rounded-lg border border-white/10 bg-white/5 text-center">
                        <p className="text-2xl mb-2">🤝</p>
                        <p className="text-white font-semibold mb-2">Support</p>
                        <p className="text-gray-400 text-sm">Response within 24 hours</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
