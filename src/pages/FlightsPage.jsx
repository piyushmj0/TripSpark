import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Filter, Star } from '../utils/icons';
import SearchForm from '../components/SearchForm';
import { Button } from '../components/Button';

const FlightsPage = ({ navigate }) => {
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    
    const handleSearch = async () => {
        setIsSearching(true);
        setTimeout(() => {
            setSearchResults([
                { id: 1, airline: "SkyWings", departure: { time: "08:30", city: "New York", code: "JFK" }, arrival: { time: "20:15", city: "Tokyo", code: "NRT" }, duration: "14h 45m", stops: 1, price: 1299, class: "Economy", amenities: ["wifi", "meals"], rating: 4.5 },
                { id: 2, airline: "AeroLux", departure: { time: "14:20", city: "New York", code: "JFK" }, arrival: { time: "06:45", city: "Tokyo", code: "HND" }, duration: "13h 25m", stops: 0, price: 2499, class: "Business", amenities: ["wifi", "meals", "lounge"], rating: 4.8 },
                { id: 3, airline: "CloudJet", departure: { time: "11:15", city: "New York", code: "LGA" }, arrival: { time: "02:30", city: "Tokyo", code: "NRT" }, duration: "16h 15m", stops: 2, price: 899, class: "Economy", amenities: ["meals"], rating: 4.2 }
            ]);
            setIsSearching(false);
        }, 1500);
    };

    const handleSelectFlight = (flight) => {
        navigate('SeatSelection', { flight });
    };

    return (
        <div className="page-container page-padded">
            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="section-header">
                    <h1 className="section-title">Find Your Perfect Flight</h1>
                    <p className="section-subtitle">Search and compare flights from hundreds of airlines worldwide</p>
                </motion.div>
                <SearchForm onSearch={handleSearch} className="max-w-4xl mx-auto mb-12" />

                {isSearching && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loading-container">
                        <div className="spinner"></div>
                        <p>Searching for the best flights...</p>
                    </motion.div>
                )}

                <AnimatePresence>
                    {searchResults.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                            <div className="results-header">
                                <h2 className="results-title">{searchResults.length} flights found</h2>
                                <Button className="button-outline"><Filter className="icon-xs" />Filters</Button>
                            </div>
                            <div className="space-y-4">
                                {searchResults.map((flight, index) => (
                                    <motion.div key={flight.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flight-card glass-effect hover-glow">
                                        <div className="flight-card-main">
                                            <div className="flight-card-route">
                                                <div className="flight-time-location">
                                                    <div className="flight-time">{flight.departure.time}</div>
                                                    <div className="flight-city">{flight.departure.city}</div>
                                                    <div className="flight-code">{flight.departure.code}</div>
                                                </div>
                                                <div className="flight-path">
                                                    <div className="flight-path-line-container">
                                                        <div className="flight-path-line"></div>
                                                        <Plane className="flight-path-icon" />
                                                        <div className="flight-path-line"></div>
                                                    </div>
                                                    <div className="flight-duration">{flight.duration}</div>
                                                    <div className="flight-stops">{flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</div>
                                                </div>
                                                <div className="flight-time-location text-right">
                                                    <div className="flight-time">{flight.arrival.time}</div>
                                                    <div className="flight-city">{flight.arrival.city}</div>
                                                    <div className="flight-code">{flight.arrival.code}</div>
                                                </div>
                                            </div>
                                            <div className="flight-card-separator"></div>
                                            <div className="flight-card-details">
                                                <div className="flight-card-airline-info">
                                                    <div className="flight-airline-name">{flight.airline}</div>
                                                    <div className="flight-airline-rating">
                                                        <Star className="icon-xs star-icon" />
                                                        <span>{flight.rating}</span>
                                                    </div>
                                                </div>
                                                <div className="flight-card-price-action">
                                                    <div className="flight-price">${flight.price}</div>
                                                    <Button onClick={() => handleSelectFlight(flight)} className="button-primary">
                                                        Select Flight
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isSearching && searchResults.length === 0 && (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="empty-state">
                        <Plane className="empty-state-icon" />
                        <h3 className="empty-state-title">Ready to take off?</h3>
                        <p className="empty-state-subtitle">Use the search form above to find your perfect flight</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default FlightsPage;
