import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, MapPin, Search } from '../utils/icons';
import { Button } from './Button';
import { Input } from './UIComponents';

const SearchForm = ({ onSearch, className = "" }) => {
    const [searchData, setSearchData] = useState({
        from: 'New York',
        to: 'Tokyo',
        departure: new Date().toISOString().slice(0, 10),
        return: '',
        passengers: 1,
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
            transition={{ delay: 0.6 }}
            className={`search-form-motion ${className}`}
        >
            <form onSubmit={handleSubmit} className="search-form">
                <div className="search-form-grid">
                    <div className="search-form-field">
                        <label>From</label>
                        <div className="input-with-icon">
                          <Plane className="input-icon" />
                          <Input name="from" value={searchData.from} onChange={handleInputChange} placeholder="Departure" />
                        </div>
                    </div>
                    <div className="search-form-field">
                        <label>To</label>
                         <div className="input-with-icon">
                           <MapPin className="input-icon" />
                           <Input name="to" value={searchData.to} onChange={handleInputChange} placeholder="Arrival" />
                        </div>
                    </div>
                    <div className="search-form-field">
                        <label>Departure</label>
                        <Input name="departure" value={searchData.departure} onChange={handleInputChange} type="date" />
                    </div>
                    <div className="search-form-field">
                        <label>Passengers</label>
                        <Input name="passengers" value={searchData.passengers} onChange={handleInputChange} type="number" min="1" />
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

export default SearchForm;
