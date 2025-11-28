import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Filter } from '../utils/icons';
import HotelSearchForm from '../components/HotelSearchForm';
import HotelCard from '../components/HotelCard';
import { Button } from '../components/Button';

const HotelsPage = ({ navigate }) => {
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const handleSearch = async () => {
        setIsSearching(true);
        setTimeout(() => {
            setSearchResults([
                { id: 1, name: "The Tokyo Palace", location: "Tokyo, Japan", rating: 4.9, price_per_night: 450, amenities: ["wifi", "pool", "spa"], image_url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", description: "Experience luxury in the heart of Tokyo with breathtaking city views and unparalleled service." },
                { id: 2, name: "Kyoto Serenity Inn", location: "Kyoto, Japan", rating: 4.7, price_per_night: 320, amenities: ["wifi", "spa", "restaurant"], image_url: "https://images.pexels.com/photos/2984857/pexels-photo-2984857.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", description: "A traditional Ryokan experience with modern comforts, nestled in the historic Gion district." },
                { id: 3, name: "Osaka City View Hotel", location: "Osaka, Japan", rating: 4.5, price_per_night: 210, amenities: ["wifi", "gym"], image_url: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", description: "Modern, convenient, and stylish accommodation perfect for exploring the vibrant city of Osaka." }
            ]);
            setIsSearching(false);
        }, 1500);
    };

    return (
        <div className="page-container page-padded">
            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="section-header">
                    <h1 className="section-title">Find Your Perfect Stay</h1>
                    <p className="section-subtitle">From luxury hotels to cozy inns, discover accommodations for every journey.</p>
                </motion.div>
                <HotelSearchForm onSearch={handleSearch} className="max-w-5xl mx-auto mb-12" />
                
                {isSearching && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loading-container"><div className="spinner"></div><p>Finding hotels...</p></motion.div>}

                <AnimatePresence>
                    {searchResults.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                            <div className="results-header">
                                <h2 className="results-title">{searchResults.length} hotels found</h2>
                                <Button className="button-outline"><Filter className="icon-xs" />Filters</Button>
                            </div>
                            <div className="space-y-6">
                                {searchResults.map((hotel, index) => <HotelCard key={hotel.id} hotel={hotel} index={index} />)}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {!isSearching && searchResults.length === 0 && (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="empty-state">
                        <Building2 className="empty-state-icon" />
                        <h3 className="empty-state-title">Your journey awaits a place to stay</h3>
                        <p className="empty-state-subtitle">Use the search form to discover amazing hotels.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default HotelsPage;
