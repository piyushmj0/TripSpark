import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search, Shield, Clock, MapPin, Star } from '../utils/icons';
import DestinationCard from '../components/DestinationCard';
import SearchForm from '../components/SearchForm';
import { Destination } from '../data/mockData';

const LandingPage = ({ navigate }) => {
    const [destinations, setDestinations] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDestinations = async () => {
            setIsLoading(true);
            const data = await Destination.list();
            setDestinations(data);
            setIsLoading(false);
        };
        loadDestinations();
    }, []);

    const nextSlide = useCallback(() => {
        if (destinations.length > 0) {
            setCurrentSlide(prev => (prev + 1) % Math.min(destinations.length, 3));
        }
    }, [destinations.length]);

    const prevSlide = () => {
        if (destinations.length > 0) {
            setCurrentSlide(prev => (prev - 1 + Math.min(destinations.length, 3)) % Math.min(destinations.length, 3));
        }
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    const handleSearch = () => navigate('Flights');
    const handleBookNow = () => navigate('Flights');

    return (
        <div className="page-container">
            <section className="hero-section">
                <AnimatePresence mode="wait">
                    {!isLoading && destinations.length > 0 && (
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                            className="hero-background"
                        >
                            <img src={destinations[currentSlide]?.image_url} alt={destinations[currentSlide]?.name} className="hero-bg-image" />
                            <div className="hero-bg-gradient" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="hero-content-container">
                    <div className="hero-content">
                        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-8">
                            <h1 className="hero-title">
                                <span>Discover Your Next</span><br /><span className="text-gradient">Dream Destination</span>
                            </h1>
                            <p className="hero-subtitle">Embark on extraordinary journeys to the world's most breathtaking destinations.</p>
                        </motion.div>
                        <SearchForm onSearch={handleSearch} className="hero-search-form" />
                        {destinations[currentSlide] && (
                            <motion.div key={destinations[currentSlide].id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="featured-destination">
                                <p className="featured-destination-label">Featured Destination</p>
                                <h3 className="featured-destination-name">{destinations[currentSlide].name}</h3>
                                <p className="featured-destination-country">{destinations[currentSlide].country}</p>
                            </motion.div>
                        )}
                    </div>
                </div>

                <div className="slider-controls">
                    <button onClick={prevSlide} className="slider-button"><ChevronLeft className="icon-md" /></button>
                    <div className="slider-indicators">
                        {destinations.slice(0, 3).map((_, index) => (
                            <button key={index} onClick={() => setCurrentSlide(index)} className={`indicator ${index === currentSlide ? 'active' : ''}`} />
                        ))}
                    </div>
                    <button onClick={nextSlide} className="slider-button"><ChevronRight className="icon-md" /></button>
                </div>
            </section>

            <section className="page-section">
                <div className="section-container">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="section-header">
                        <h2 className="section-title">Why Choose TripSpark?</h2>
                        <p className="section-subtitle">Experience the future of travel booking with our premium features and unmatched service.</p>
                    </motion.div>
                    <div className="features-grid">
                        {[
                            { icon: Search, title: "Smart Search", description: "AI-powered search finds the best deals across millions of flights and hotels in seconds." },
                            { icon: Shield, title: "Secure Booking", description: "Bank-level security and 24/7 support ensure your bookings are always protected." },
                            { icon: Clock, title: "Instant Confirmation", description: "Get instant confirmation and mobile tickets for hassle-free travel experiences." }
                        ].map((feature, index) => (
                            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} className="feature-card glass-effect hover-glow group">
                                <div className="feature-icon-wrapper">
                                    <feature.icon className="feature-icon" />
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="page-section">
                <div className="section-container">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="section-header">
                        <h2 className="section-title">Popular Destinations</h2>
                        <p className="section-subtitle">Explore our handpicked selection of the world's most extraordinary places.</p>
                    </motion.div>
                    <div className="destinations-grid">
                        {destinations.slice(0, 6).map((destination, index) => (
                            <DestinationCard key={destination.id} destination={destination} index={index} onBookNow={handleBookNow} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
