import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Calendar, CheckCircle, AlertCircle, XCircle, Clock } from '../utils/icons';
import { Card, CardHeader, CardTitle, CardContent, Badge } from '../components/UIComponents';
import { Button } from '../components/Button';
import { Booking } from '../data/mockData';

const BookingsPage = ({ navigate }) => {
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadBookings = async () => {
            setIsLoading(true);
            const data = await Booking.list('-created_date');
            setBookings(data);
            setIsLoading(false);
        };
        loadBookings();
    }, []);
    
    const statusInfo = {
        confirmed: { class: 'status-confirmed', icon: CheckCircle },
        pending: { class: 'status-pending', icon: AlertCircle },
        cancelled: { class: 'status-cancelled', icon: XCircle }
    };
    
    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div className="page-container page-padded">
            <div className="max-w-6xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="section-header">
                    <h1 className="section-title">My Bookings</h1>
                    <p className="section-subtitle">Track and manage your travel reservations</p>
                </motion.div>
                
                {isLoading && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loading-container"><div className="spinner"></div><p>Loading bookings...</p></motion.div>}

                <AnimatePresence>
                    {!isLoading && bookings.length > 0 && (
                        <div className="space-y-6">
                            {bookings.map((booking, index) => {
                                const status = statusInfo[booking.status] || { class: '', icon: Clock };
                                const StatusIcon = status.icon;
                                return (
                                <motion.div key={booking.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                                    <Card className="glass-effect border-gray-700 hover-glow">
                                        <CardHeader>
                                            <div className="booking-card-header">
                                                <div>
                                                    <CardTitle className="capitalize">{booking.booking_type} Booking</CardTitle>
                                                    <div className="booking-date"><Calendar className="icon-xs" />Booked on {formatDate(booking.created_date)}</div>
                                                </div>
                                                <Badge className={`capitalize ${status.class}`}><StatusIcon className="icon-xs" />{booking.status}</Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="booking-card-grid">
                                                <div><p className="booking-label">From</p><p className="booking-value">{booking.departure_city || 'N/A'}</p></div>
                                                <div><p className="booking-label">To</p><p className="booking-value">{booking.destination}</p></div>
                                                <div><p className="booking-label">Departure</p><p className="booking-value">{formatDate(booking.departure_date)}</p></div>
                                            </div>
                                            <div className="booking-card-footer">
                                                <div>
                                                    <p className="booking-label">Total Paid</p>
                                                    <p className="booking-price">${booking.total_price?.toFixed(2) || '0.00'}</p>
                                                </div>
                                                <Button className="button-primary">Download Ticket</Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                                );
                            })}
                        </div>
                    )}
                </AnimatePresence>
                
                {!isLoading && bookings.length === 0 && (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="empty-state">
                        <div className="empty-state-icon-wrapper"><Plane className="empty-state-icon large" /></div>
                        <h3 className="empty-state-title">No bookings yet</h3>
                        <p className="empty-state-subtitle">Start planning your next adventure!</p>
                        <Button onClick={() => navigate("Flights")} className="button-primary">Book Your First Flight</Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default BookingsPage;
