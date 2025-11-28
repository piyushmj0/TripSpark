import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Plane, Building2, User, Menu, X } from '../utils/icons';
import { Button } from './Button';

const Layout = ({ children, currentPageName, navigate }) => {
    const navigationItems = [
        { title: "Home", name: "Landing", icon: Globe },
        { title: "Flights", name: "Flights", icon: Plane },
        { title: "Hotels", name: "Hotels", icon: Building2 },
        { title: "My Bookings", name: "Bookings", icon: User },
    ];
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const NavLink = ({ item, isMobile }) => (
        <a
            href="#"
            onClick={(e) => { e.preventDefault(); navigate(item.name); setMobileMenuOpen(false); }}
            className={`nav-link ${currentPageName === item.name ? 'active' : ''} ${isMobile ? 'mobile' : ''}`}
        >
            <item.icon className="nav-link-icon" />
            {item.title}
        </a>
    );

    return (
        <div className="app-container">
            <header className="app-header glass-effect">
                <div className="header-content">
                    <div className="header-left">
                        <a href="#" onClick={(e) => {e.preventDefault(); navigate('Landing');}} className="logo">
                           <Plane className="logo-icon" />
                           <span className="logo-text">TripSpark</span>
                        </a>
                        <nav className="header-nav-desktop">
                            {navigationItems.map((item) => <NavLink key={item.name} item={item} />)}
                        </nav>
                    </div>
                    <div className="header-right">
                        <div className="header-actions-desktop">
                            <Button className="button-ghost">Sign In</Button>
                            <Button className="button-primary">Sign Up</Button>
                        </div>
                        <div className="header-mobile-menu-trigger">
                             <Button onClick={() => setMobileMenuOpen(true)} className="button-ghost button-icon">
                                <Menu />
                             </Button>
                        </div>
                    </div>
                </div>
            </header>

            <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mobile-menu-overlay"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="mobile-menu-panel"
                        onClick={(e) => e.stopPropagation()}
                    >
                         <div className="mobile-menu-header">
                           <span className="logo-text">Menu</span>
                           <Button onClick={() => setMobileMenuOpen(false)} className="button-ghost button-icon"><X/></Button>
                         </div>
                         <nav className="mobile-menu-nav">
                             {navigationItems.map((item) => <NavLink key={item.name} item={item} isMobile={true} />)}
                         </nav>
                         <div className="mobile-menu-footer">
                            <Button className="button-ghost button-full">Sign In</Button>
                            <Button className="button-primary button-full">Sign Up</Button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>
            
            <main className="main-content">
                {children}
            </main>

            <footer className="app-footer">
                <div className="footer-content">
                    <div className="footer-grid">
                        <div className="footer-col-main">
                            <a href="#" onClick={(e) => { e.preventDefault(); navigate('Landing'); }} className="footer-logo-link">
                                <div className="footer-logo-icon-wrapper">
                                    <Plane className="footer-logo-icon" />
                                </div>
                                <span className="logo-text text-gradient">TripSpark</span>
                            </a>
                            <p className="footer-description">
                                Discover extraordinary destinations and create unforgettable memories with our premium travel experiences.
                            </p>
                        </div>
                        <div className="footer-col-links">
                            <h3 className="footer-links-title">Quick Links</h3>
                            <ul className="footer-links-list">
                                {navigationItems.map((item) => (
                                    <li key={item.title}>
                                        <a href="#" onClick={(e) => { e.preventDefault(); navigate(item.name); }} className="footer-link">
                                            {item.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="footer-col-links">
                            <h3 className="footer-links-title">Support</h3>
                            <ul className="footer-links-list">
                                <li><a href="#" className="footer-link">Help Center</a></li>
                                <li><a href="#" className="footer-link">Contact Us</a></li>
                                <li><a href="#" className="footer-link">Terms</a></li>
                                <li><a href="#" className="footer-link">Privacy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 TripSpark. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
