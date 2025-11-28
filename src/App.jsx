import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import FlightsPage from './pages/FlightsPage';
import HotelsPage from './pages/HotelsPage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import BookingsPage from './pages/BookingsPage';
import { globalStyles } from './styles/globalStyles';

export default function App() {
    const [page, setPage] = useState({ name: 'Landing', data: null });

    const navigate = (pageName, data = null) => {
        window.scrollTo(0, 0); 
        setPage({ name: pageName, data });
    };

    const pages = {
        'Landing': <LandingPage navigate={navigate} pageData={page.data} />,
        'Flights': <FlightsPage navigate={navigate} pageData={page.data} />,
        'Hotels': <HotelsPage navigate={navigate} pageData={page.data} />,
        'SeatSelection': <SeatSelectionPage navigate={navigate} pageData={page.data} />,
        'Bookings': <BookingsPage navigate={navigate} pageData={page.data} />,
    };

    const CurrentPage = pages[page.name] || <div>Page not found</div>;

    return (
        <>
            <style>{globalStyles}</style>
            <Layout currentPageName={page.name} navigate={navigate}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={page.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {CurrentPage}
                    </motion.div>
                </AnimatePresence>
            </Layout>
        </>
    );
}
