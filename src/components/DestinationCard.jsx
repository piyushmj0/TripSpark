import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight } from '../utils/icons';
import { Button } from './Button';

const DestinationCard = ({ destination, index, onBookNow }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="destination-card-motion"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => onBookNow(destination)}
        >
            <div className="destination-card">
                <div className="destination-card-image-wrapper">
                    <motion.img
                        src={destination.image_url}
                        alt={destination.name}
                        className="destination-card-image"
                        animate={{ scale: isHovered ? 1.1 : 1,}}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    <div className="destination-card-image-gradient" />
                </div>
                <div className="destination-card-content-wrapper">
                    <motion.div animate={{ y: isHovered ? -10 : 0 }} transition={{ duration: 0.3 }}>
                        <div className="destination-card-category">
                            {destination.category.charAt(0).toUpperCase() + destination.category.slice(1)}
                        </div>
                        <div className="destination-card-location">
                            <MapPin className="icon-xs" />
                            <span>{destination.country}</span>
                        </div>
                        <h3 className="destination-card-title">{destination.name}</h3>
                        <p className="destination-card-description">{destination.description}</p>
                        <div className="destination-card-bottom-row">
                            <div className="destination-card-details">
                                {destination.rating && (
                                    <div className="destination-card-rating">
                                        <Star className="icon-xs star-icon" />
                                        <span className="font-medium">{destination.rating}</span>
                                    </div>
                                )}
                                {destination.price_from && (
                                    <div>
                                        <span className="text-sm">From </span>
                                        <span className="font-bold">${destination.price_from}</span>
                                    </div>
                                )}
                            </div>
                            <motion.div
                                animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Button size="sm" onClick={(e) => { e.stopPropagation(); onBookNow(destination); }} className="button-primary button-sm">
                                    Book Now
                                    <ArrowRight className="icon-xs" />
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
                {destination.popular && (
                    <div className="destination-card-popular-badge">
                        POPULAR
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default DestinationCard;
