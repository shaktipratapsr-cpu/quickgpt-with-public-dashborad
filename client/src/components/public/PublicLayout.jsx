import React, { useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from '../../pages/Login';
import PublicNavbar from './PublicNavbar';
import HomeSection from './HomeSection';
import FeaturesSection from './FeaturesSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import CTASection from './CTASection';
import Footer from './Footer';

const PublicLayout = () => {
    // Refs for smooth scrolling to sections
    const homeRef = useRef(null);
    const featuresRef = useRef(null);
    const aboutRef = useRef(null);
    const contactRef = useRef(null);

    // Handle navbar navigation clicks
    const handleNavClick = (sectionId) => {
        const refs = {
            home: homeRef,
            features: featuresRef,
            about: aboutRef,
            contact: contactRef
        };

        const ref = refs[sectionId];
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <Routes>
            {/* Main public landing page */}
            <Route
                path="/"
                element={
                    <div className="bg-black">
                        {/* Navbar - sticky at top */}
                        <PublicNavbar onNavClick={handleNavClick} />

                        {/* Main content */}
                        <div>
                            {/* Home/Hero Section */}
                            <div ref={homeRef}>
                                <HomeSection />
                            </div>

                            {/* Features Section */}
                            <div ref={featuresRef}>
                                <FeaturesSection />
                            </div>

                            {/* About Section */}
                            <div ref={aboutRef}>
                                <AboutSection />
                            </div>

                            {/* Contact Section */}
                            <div ref={contactRef}>
                                <ContactSection />
                            </div>

                            {/* Call-to-Action Section */}
                            <CTASection />

                            {/* Footer */}
                            <Footer />
                        </div>
                    </div>
                }
            />

            {/* Login route - displayed in public layout */}
            <Route path="/login" element={<Login />} />
        </Routes>
    );
};

export default PublicLayout;
