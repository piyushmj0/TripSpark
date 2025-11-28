import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Search } from '../utils/icons';
import { Button } from './Button';
import { Input } from './UIComponents';

const HotelSearchForm = ({ onSearch, className = "" }) => {
    const [searchData, setSearchData] = React.useState({
        location: 'Tokyo, Japan',
        checkIn: new Date().toISOString().slice(0, 10),
        checkOut: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().slice(0, 10),
        guests: 2
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSearchData(prev => ({...prev, [name]: value }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(searchData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`search-form-motion ${className}`}
        >
            <form onSubmit={handleSubmit} className="search-form ">
                <div className="hotel-search-form-grid">
                    <div className="search-form-field hotel-search-location">
                        <label>Location</label>
                        <div className="input-with-icon">
                            <MapPin className="input-icon" />
                            <Input name="location" value={searchData.location} onChange={handleInputChange} placeholder="e.g., Tokyo, Japan" />
                        </div>
                    </div>
                    <div className="search-form-field">
                        <label>Check-in</label>
                        <Input name="checkIn" value={searchData.checkIn} onChange={handleInputChange} type="date" />
                    </div>
                    <div className="search-form-field">
                        <label>Check-out</label>
                        <Input name="checkOut" value={searchData.checkOut} onChange={handleInputChange} type="date" />
                    </div>
                </div>
                 <div className="search-form-button-container">
                    <Button type="submit" className="button-primary button-lg">
                        <Search className="icon-sm" />
                        Search
                    </Button>
                </div>
            </form>
        </motion.div>
    );
};

export default HotelSearchForm;
