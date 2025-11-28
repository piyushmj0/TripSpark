import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight } from '../utils/icons';
import { Badge } from './UIComponents';
import { Button } from './Button';

const HotelCard = ({ hotel, index }) => {
    const amenityIcons = { 
        wifi: () => <span>📶</span>, 
        pool: () => <span>🏊</span>, 
        gym: () => <span>💪</span>, 
        spa: () => <span>🧖</span>, 
        restaurant: () => <span>🍽️</span>, 
        parking: () => <span>🅿️</span> 
    };
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="hotel-card glass-effect hover-glow"
        >
            <div className="hotel-card-image-wrapper">
                <img src={hotel.image_url} alt={hotel.name} className="hotel-card-image" />
            </div>
            <div className="hotel-card-content">
                <div className="hotel-card-header">
                    <div>
                        <div className="hotel-card-location">
                            <MapPin className="icon-xs" />
                            {hotel.location}
                        </div>
                        <h3 className="hotel-card-title">{hotel.name}</h3>
                    </div>
                    <div className="hotel-card-rating">
                        <Star className="icon-xs star-icon" />
                        <span className="font-semibold">{hotel.rating}</span>
                    </div>
                </div>
                <p className="hotel-card-description">{hotel.description}</p>
                <div className="hotel-card-amenities">
                    {hotel.amenities.slice(0, 3).map(amenity => (
                        <Badge key={amenity} className="badge-secondary capitalize">
                            {React.createElement(amenityIcons[amenity] || Star, { className: 'icon-xxs' })}
                            {amenity}
                        </Badge>
                    ))}
                </div>
                <div className="hotel-card-footer">
                    <div>
                        <p className="price-label">from</p>
                        <p className="price">
                            ${hotel.price_per_night}
                            <span className="price-per-night">/night</span>
                        </p>
                    </div>
                    <Button className="button-primary">
                        View Deal
                        <ArrowRight className="icon-xs" />
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

export default HotelCard;
