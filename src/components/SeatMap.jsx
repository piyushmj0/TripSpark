import React from 'react';
import { motion } from 'framer-motion';
import { User, Check } from '../utils/icons';

const SeatMap = ({ onSeatSelect, selectedSeats = [] }) => {
    const seatTypes = { economy: { price: 0 }, premium: { price: 150 }, business: { price: 500 } };
    
    const [seats] = React.useState(() => {
        const generatedSeats = [];
        for (let row = 1; row <= 3; row++) ['A', 'B', 'C', 'D'].forEach(letter => generatedSeats.push({ id: `${row}${letter}`, row, type: 'business', available: Math.random() > 0.3, price: seatTypes.business.price }));
        for (let row = 4; row <= 8; row++) ['A', 'B', 'C', 'D', 'E', 'F'].forEach(letter => generatedSeats.push({ id: `${row}${letter}`, row, type: 'premium', available: Math.random() > 0.4, price: seatTypes.premium.price }));
        for (let row = 9; row <= 30; row++) ['A', 'B', 'C', 'D', 'E', 'F'].forEach(letter => generatedSeats.push({ id: `${row}${letter}`, row, type: 'economy', available: Math.random() > 0.5, price: seatTypes.economy.price }));
        return generatedSeats;
    });

    const handleSeatClick = (seat) => {
        if (seat.available) onSeatSelect(seat);
    };

    const getSeatState = (seat) => {
        if (!seat.available) return 'occupied';
        if (selectedSeats.some(s => s.id === seat.id)) return 'selected';
        return 'available';
    };

    const SeatButton = ({ seat, state, ...props }) => {
        let stateClass = '';
        switch(state) {
            case 'available':
                stateClass = `seat-available seat-${seat.type}`;
                break;
            case 'selected':
                stateClass = `seat-selected seat-${seat.type}`;
                break;
            case 'occupied':
                stateClass = 'seat-occupied';
                break;
            default:
                break;
        }

        return (
            <motion.button
                className={`seat-button ${stateClass}`}
                onClick={() => handleSeatClick(seat)}
                disabled={state === 'occupied'}
                whileHover={state === 'available' ? { scale: 1.2 } : {}}
                whileTap={state === 'available' ? { scale: 0.95 } : {}}
            >
                {state === 'occupied' && <User className="icon-xxs" />}
                {state === 'selected' && <Check className="icon-sm" />}
            </motion.button>
        );
    }
    
    const renderSeatRow = (rowNumber) => {
        const rowSeats = seats.filter(seat => seat.row === rowNumber);
        const leftSeats = rowSeats.filter(seat => ['A', 'B', 'C'].includes(seat.id.slice(-1)));
        const rightSeats = rowSeats.filter(seat => ['D', 'E', 'F'].includes(seat.id.slice(-1)));
        
        return (
            <div key={rowNumber} className="seat-row">
                <div className="seat-row-number">{rowNumber}</div>
                <div className="seat-group"> {leftSeats.map(seat => <SeatButton key={seat.id} seat={seat} state={getSeatState(seat)} />)} </div>
                <div className="seat-aisle"></div>
                <div className="seat-group"> {rightSeats.map(seat => <SeatButton key={seat.id} seat={seat} state={getSeatState(seat)} />)} </div>
                <div className="seat-row-number">{rowNumber}</div>
            </div>
        );
    };
    
    return (
        <div className="seat-map-container glass-effect">
            <div className="seat-map-legend">
                <div className="legend-item"><div className="legend-box seat-economy"></div>Economy</div>
                <div className="legend-item"><div className="legend-box seat-premium"></div>Premium</div>
                <div className="legend-item"><div className="legend-box seat-business"></div>Business</div>
                <div className="legend-item"><div className="legend-box seat-occupied"></div>Occupied</div>
                <div className="legend-item"><div className="legend-box seat-selected-legend"></div>Selected</div>
            </div>
            <div className="seat-map-scroll">
                <h3 className="seat-class-header business-header">Business</h3>
                {[1, 2, 3].map(renderSeatRow)}
                <h3 className="seat-class-header premium-header">Premium</h3>
                {[4, 5, 6, 7, 8].map(renderSeatRow)}
                <h3 className="seat-class-header economy-header">Economy</h3>
                {Array.from({ length: 22 }, (_, i) => i + 9).map(renderSeatRow)}
            </div>
        </div>
    );
};

export default SeatMap;
