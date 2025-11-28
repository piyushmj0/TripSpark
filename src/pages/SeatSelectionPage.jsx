import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, CreditCard } from '../utils/icons';
import SeatMap from '../components/SeatMap';
import { Button } from '../components/Button';
import { Booking } from '../data/mockData';

const SeatSelectionPage = ({ navigate, pageData }) => {
    const flight = pageData?.flight;
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
        if (!flight) {
            navigate('Flights');
        }
    }, [flight, navigate]);

    if (!flight) return null;

    const handleSeatSelect = (seat) => {
        setSelectedSeats(prev => {
            const isSelected = prev.some(s => s.id === seat.id);
            return isSelected ? prev.filter(s => s.id !== seat.id) : [...prev, seat];
        });
    };

    const calculateTotalPrice = () => {
        const seatUpgrades = selectedSeats.reduce((total, seat) => total + seat.price, 0);
        return flight.price * (selectedSeats.length || 1) + seatUpgrades;
    };

    const handleBookNow = async () => {
        if (selectedSeats.length === 0) {
            alert("Please select at least one seat.");
            return;
        }
        setIsBooking(true);
        try {
            await Booking.create({
                booking_type: "flight",
                destination: flight.arrival.city,
                departure_city: flight.departure.city,
                departure_date: new Date().toISOString().split('T')[0],
                passengers: selectedSeats.length,
                class: flight.class.toLowerCase(),
                total_price: calculateTotalPrice(),
                passenger_details: selectedSeats.map((seat, i) => ({ name: `Passenger ${i+1}`, seat: seat.id }))
            });
            navigate('Bookings');
        } catch (error) {
            console.error("Booking error:", error);
        } finally {
            setIsBooking(false);
        }
    };

    return (
        <div className="page-container page-padded">
            <div className="section-container">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="page-header-nav">
                    <Button variant="ghost" size="icon" onClick={() => navigate('Flights')} className="back-button"><ArrowLeft className="icon-sm" /></Button>
                    <div>
                        <h1 className="section-title">Select Your Seats</h1>
                        <p className="section-subtitle">Choose the perfect seats for your journey</p>
                    </div>
                </motion.div>
                <div className="seat-selection-layout">
                    <div className="seat-selection-map-area">
                        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                            <SeatMap onSeatSelect={handleSeatSelect} selectedSeats={selectedSeats} />
                        </motion.div>
                    </div>
                    <div className="seat-selection-sidebar">
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="summary-card glass-effect">
                            <h3 className="summary-title">Flight Details</h3>
                            <div className="summary-row"><span className="summary-label">Route</span>{flight.departure.code} → {flight.arrival.code}</div>
                            <div className="summary-row"><span className="summary-label">Airline</span>{flight.airline}</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="summary-card glass-effect">
                            <h3 className="summary-title icon-title"><Users className="icon-sm" />Selected Seats</h3>
                            {selectedSeats.length > 0 ? (
                                <div className="selected-seats-list">
                                    {selectedSeats.map(seat => (
                                        <div key={seat.id} className="selected-seat-item">
                                            <div>
                                                <span className="font-medium">Seat {seat.id}</span>
                                                <span className="seat-type-label capitalize">({seat.type})</span>
                                            </div>
                                            {seat.price > 0 && <span className="seat-price-upgrade">+${seat.price}</span>}
                                        </div>
                                    ))}
                                </div>
                            ) : (<p className="summary-placeholder">No seats selected</p>)}
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="summary-card glass-effect">
                            <h3 className="summary-title">Price Summary</h3>
                            <div className="price-summary-details">
                                <div className="summary-row"><span className="summary-label">Base Price ({selectedSeats.length || 1} x ${flight.price})</span><span>${flight.price * (selectedSeats.length || 1)}</span></div>
                                {selectedSeats.filter(s => s.price > 0).map(s => <div key={s.id} className="summary-row"><span className="summary-label">Seat {s.id} Upgrade</span><span>+${s.price}</span></div>)}
                                <div className="summary-total">
                                    <div className="summary-row total-row"><span className="font-semibold">Total</span><span className="total-price">${calculateTotalPrice()}</span></div>
                                </div>
                            </div>
                            <Button onClick={handleBookNow} disabled={isBooking || selectedSeats.length === 0} className="button-primary book-now-button">
                                {isBooking ? <div className="spinner-small"></div> : <><CreditCard className="icon-sm" />Book Now</>}
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatSelectionPage;
