// Global styles for the TripSpark application

export const globalStyles = `
    /* --- GLOBAL STYLES & RESETS --- */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    :root { --toastify-color-light: #1f2937; --toastify-color-dark: #1f2937; --toastify-text-color-light: #fff; --toastify-text-color-dark: #fff;}
    body { font-family: 'Inter', sans-serif; background-color: #0a0e1a; color: #e5e7eb; margin: 0; }
    * { box-sizing: border-box; }
    .glass-effect { backdrop-filter: blur(16px) saturate(180%); -webkit-backdrop-filter: blur(16px) saturate(180%); background-color: rgba(23, 29, 46, 0.75); border: 1px solid rgba(255, 255, 255, 0.125); }
    .hover-glow:hover { box-shadow: 0 0 20px rgba(250, 204, 21, 0.2); transition: box-shadow 0.3s ease-in-out; }
    .text-gradient { background: linear-gradient(to right, #FBBF24, #14B8A6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: #1e293b; }
    ::-webkit-scrollbar-thumb { background: #475569; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #64748b; }
    .space-y-4 > *:not(:last-child) { margin-bottom: 1rem; }
    .space-y-6 > *:not(:last-child) { margin-bottom: 1.5rem; }
    .font-medium { font-weight: 500; }
    .font-semibold { font-weight: 600; }
    .text-sm { font-size: 0.875rem; }

    /* --- ICONS --- */
    .icon-xxs { width: 0.8rem; height: 0.8rem; margin-right: 0.25rem; }
    .icon-xs { width: 1rem; height: 1rem; margin-right: 0.25rem; }
    .icon-sm { width: 1.25rem; height: 1.25rem; margin-right: 0.5rem; }
    .icon-md { width: 1.5rem; height: 1.5rem; }
    .star-icon { fill: #FBBF24; color: #FBBF24; }

    /* --- BUTTONS --- */
    .button { display: inline-flex; align-items: center; justify-content: center; border-radius: 0.375rem; font-size: 0.875rem; font-weight: 500; transition: all 0.2s ease-in-out; border: none; cursor: pointer; padding: 0.5rem 1rem; }
    .button:disabled { opacity: 0.5; cursor: not-allowed; }
    .button-primary { background: linear-gradient(to right, #FBBF24, #14B8A6); color: #111827; }
    .button-primary:hover { transform: scale(1.05); }
    .button-outline { border: 1px solid #4b5563; color: #fff; background-color: transparent; }
    .button-outline:hover { background-color: rgba(255,255,255,0.05); }
    .button-ghost { background-color: transparent; color: #fff; }
    .button-ghost:hover { background-color: rgba(255,255,255,0.1); }
    .button-icon { width: 2.5rem; height: 2.5rem; }
    .button-sm { padding: 0.25rem 0.75rem; font-size: 0.75rem; }
    .button-lg { padding: 0.75rem 3rem; font-size: 1rem; font-weight: 600; height: 3rem; }
    .button-full { width: 100%; }

    /* --- FORMS & INPUTS --- */
    .input { height: 3rem; width: 100%; border-radius: 0.375rem; border: 1px solid #4b5563; background-color: rgba(255,255,255,0.05); padding: 0.5rem 0.75rem; color: #fff; }
    .input::placeholder { color: #9ca3af; }
    .input:focus { outline: none; border-color: #FBBF24; }
    .input-with-icon { position: relative; }
    .input-with-icon .input { padding-left: 2.5rem; }
    .input-icon { position: absolute; left: 0.75rem; bottom: 0.75rem; width: 1.25rem; height: 1.25rem; color: #9ca3af; }
    .search-form-motion { padding: 1.5rem; border-radius: 1rem; }
    .search-form { display: flex; flex-direction: column; gap: 1.5rem; align-items:center;}
    .search-form-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1rem; }
    .hotel-search-form-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1rem; }
    .search-form-field { display: flex; flex-direction: column; }
    .search-form-field label { font-size: 0.875rem; font-weight: 500; color: #9ca3af; margin-bottom: 0.5rem; }
    .search-form-button-container { display: flex; justify-content: center; }

    /* --- CARDS & BADGES --- */
    .card { border: 1px solid #374151; }
    .card-header { padding: 1.5rem; }
    .card-content { padding: 1.5rem; }
    .card-title { font-size: 1.25rem; font-weight: 600; color: #fff; }
    .badge { display: inline-flex; align-items: center; border-radius: 9999px; padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 600; }
    .badge-secondary { background-color: #374151; color: #d1d5db; border: 1px solid #4b5563; }
    .status-confirmed { background-color: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
    .status-pending { background-color: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
    .status-cancelled { background-color: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }

    /* --- LAYOUT & CONTAINERS --- */
    .app-container { min-height: 100vh; background-color: #0a0e1a; font-family: 'Inter', sans-serif; color: #fff; }
    .main-content { padding-top: 5rem; }
    .page-container { min-height: 100vh; }
    .page-padded { padding-top: 6rem; padding-bottom: 2rem; padding-left: 1rem; padding-right: 1rem; }
    .section-container { max-width: 1280px; margin: 0 auto; }
    .page-section { padding: 5rem 1rem; }
    .section-header { text-align: center; margin-bottom: 4rem; }
    .section-title { font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem; }
    .section-subtitle { font-size: 1.125rem; color: #9ca3af; max-width: 640px; margin: 0 auto; }
    .loading-container, .empty-state { text-align: center; padding: 3rem 0; }
    .spinner { display: inline-block; width: 3rem; height: 3rem; border-radius: 50%; border: 2px solid transparent; border-bottom-color: #FBBF24; animation: spin 1s linear infinite; margin-bottom: 1rem; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    .empty-state-icon { width: 6rem; height: 6rem; color: #4b5563; margin: 0 auto 1.5rem auto; }
    .empty-state-icon.large { width: 3rem; height: 3rem; }
    .empty-state-icon-wrapper { width: 6rem; height: 6rem; background-color: #1f2937; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; }
    .empty-state-title { font-size: 1.25rem; color: #d1d5db; margin-bottom: 0.5rem; }
    .empty-state-subtitle { color: #6b7280; margin-bottom: 1.5rem; }

    /* --- HEADER --- */
    .app-header { position: fixed; top: 0; left: 0; right: 0; z-index: 50; }
    .header-content { display: flex; align-items: center; justify-content: space-between; height: 5rem; max-width: 1280px; margin: 0 auto; padding: 0 1rem; }
    .header-left { display: flex; align-items: center; gap: 2.5rem; }
    .logo { display: flex; align-items: center; gap: 0.5rem; text-decoration: none; }
    .logo-icon { width: 2rem; height: 2rem; color: #FBBF24; transform: rotate(-45deg); }
    .logo-text { font-size: 1.5rem; font-weight: 700; color: #fff; }
    .header-nav-desktop { display: none; }
    .nav-link { display: flex; align-items: center; padding: 0.5rem 0.75rem; border-radius: 0.375rem; font-size: 0.875rem; font-weight: 500; color: #d1d5db; text-decoration: none; transition: all 0.2s; line-height: 1; }
    .nav-link:hover { background-color: rgba(255,255,255,0.05); }
    .nav-link.active { background-color: rgba(251, 191, 36, 0.1); color: #FBBF24; line-height: 1; }
    .nav-link-icon { width: 1.25rem; height: 1.25rem; margin-right: 0.75rem; }
    .header-right { display: flex; align-items: center; }
    .header-actions-desktop { display: none; }
    .header-mobile-menu-trigger { display: block; }
    .mobile-menu-overlay { position: fixed; inset: 0; z-index: 50; background-color: rgba(0,0,0,0.8); }
    .mobile-menu-panel { position: fixed; top: 0; left: 0; bottom: 0; width: 16rem; background-color: #0a0e1a; padding: 1rem; display: flex; flex-direction: column; }
    .mobile-menu-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .mobile-menu-nav { flex-grow: 1; display: flex; flex-direction: column; gap: 0.5rem; }
    .mobile-menu-footer { display: flex; flex-direction: column; gap: 0.75rem; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid #374151; }

    /* --- FOOTER --- */
    .app-footer { background-color: rgba(10,14,26,0.5); border-top: 1px solid #374151; margin-top: 5rem; }
    .footer-content { max-width: 1280px; margin: 0 auto; padding: 3rem 1rem; }
    .footer-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
    .footer-col-main { grid-column: span 1; }
    .footer-logo-link { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; text-decoration: none; }
    .footer-logo-icon-wrapper { width: 2.5rem; height: 2.5rem; background: linear-gradient(to right, #FBBF24, #14B8A6); border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; transition: transform 0.3s; }
    .footer-logo-link:hover .footer-logo-icon-wrapper { transform: scale(1.1); }
    .footer-logo-icon { width: 1.5rem; height: 1.5rem; color: #111827; }
    .footer-description { color: #9ca3af; max-width: 448px; }
    .footer-col-links { }
    .footer-links-title { font-weight: 600; color: #fff; margin-bottom: 1rem; }
    .footer-links-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem; }
    .footer-link { color: #9ca3af; text-decoration: none; transition: color 0.2s; }
    .footer-link:hover { color: #FBBF24; }
    .footer-bottom { border-top: 1px solid #374151; margin-top: 2rem; padding-top: 2rem; text-align: center; color: #9ca3af; }

    /* --- LANDING PAGE --- */
    .hero-section { position: relative; height: 100vh; overflow: hidden; }
    .hero-background { position: absolute; inset: 0; }
    .hero-bg-image { width: 100%; height: 100%; object-fit: cover; }
    .hero-bg-gradient { position: absolute; inset: 0; background: linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0.6)); }
    .hero-content-container { position: relative; z-index: 10; display: flex; align-items: center; justify-content: center; height: 100%; padding: 5rem 1rem 8rem 1rem; }
    .hero-content { max-width: 768px; margin: 0 auto; text-align: center; color: #fff; }
    .hero-title { font-size: 2.25rem; font-weight: 700; margin-bottom: 1.5rem; line-height: 1.2; }
    .hero-subtitle { font-size: 1.25rem; color: #d1d5db; max-width: 640px; margin: 0 auto 2rem auto; }
    .hero-search-form { max-width: 768px; margin: 0 auto; }
    .featured-destination { margin-top: 2rem; text-align: center; }
    .featured-destination-label { color: #9ca3af; margin-bottom: 0.5rem; }
    .featured-destination-name { font-size: 1.5rem; font-weight: 600; }
    .featured-destination-country { color: #d1d5db; }
    .slider-controls { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 1rem; }
    .slider-button { width: 3rem; height: 3rem; border-radius: 9999px; color: #fff; background-color: transparent; }
    .slider-button:hover { background-color: rgba(255,255,255,0.1); }
    .slider-indicators { display: flex; gap: 0.5rem; }
    .indicator { width: 0.75rem; height: 0.75rem; border-radius: 50%; background-color: rgba(255,255,255,0.3); transition: all 0.3s; cursor: pointer; border: none;}
    .indicator.active { background-color: #FBBF24; }
    .mb-8 { margin-bottom: 2rem; }

    /* --- FEATURES --- */
    .features-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 2rem; }
    .feature-card { border-radius: 0.75rem; padding: 2rem; text-align: center; }
    .feature-icon-wrapper { width: 4rem; height: 4rem; background: linear-gradient(to right, #FBBF24, #14B8A6); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; transition: transform 0.3s; }
    .feature-card:hover .feature-icon-wrapper { transform: scale(1.1); }
    .feature-icon { width: 2rem; height: 2rem; color: #111827; }
    .feature-title { font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem; }
    .feature-description { color: #9ca3af; }

    /* --- DESTINATIONS --- */
    .destinations-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 2rem; }
    .destination-card-motion { position: relative; cursor: pointer; }
    .destination-card { position: relative; overflow: hidden; border-radius: 1rem; height: 24rem; }
    .destination-card-image-wrapper { position: absolute; inset: 0; }
    .destination-card-image { width: 100%; height: 100%; object-fit: cover; }
    .destination-card-image-gradient { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2), transparent); }
    .destination-card-content-wrapper { position: absolute; inset: 0; padding: 1.5rem; display: flex; flex-direction: column; justify-content: flex-end; }
    .destination-card-category { display: inline-flex; align-items: center; padding: 0.25rem 0.75rem; border-radius: 9999px; background-color: rgba(251, 191, 36, 0.2); color: #FBBF24; font-size: 0.875rem; font-weight: 500; margin-bottom: 0.75rem; }
    .destination-card-location { display: flex; align-items: center; color: #d1d5db; margin-bottom: 0.5rem; font-size: 0.875rem; }
    .destination-card-title { font-size: 1.5rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; }
    .destination-card-description { color: #d1d5db; font-size: 0.875rem; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .destination-card-bottom-row { display: flex; align-items: center; justify-content: space-between; }
    .destination-card-details { display: flex; align-items: center; gap: 1rem; }
    .destination-card-rating { display: flex; align-items: center; color: #fff; }
    .destination-card-popular-badge { position: absolute; top: 1rem; right: 1rem; background: linear-gradient(to right, #FBBF24, #14B8A6); color: #111827; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; }

    /* --- FLIGHTS PAGE --- */
    .results-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .results-title { font-size: 1.5rem; font-weight: 600; }
    .flight-card { border-radius: 0.75rem; padding: 1.5rem; }
    .flight-card-main { display: flex; flex-direction: column; gap: 1.5rem; }
    .flight-card-route { display: grid; grid-template-columns: 1fr; gap: 1.5rem; align-items: center; }
    .flight-time-location { }
    .flight-time { font-size: 1.5rem; font-weight: 700; }
    .flight-city { color: #9ca3af; }
    .flight-code { font-size: 0.875rem; color: #6b7280; }
    .flight-path { text-align: center; }
    .flight-path-line-container { display: flex; align-items: center; justify-content: center; margin-bottom: 0.5rem; }
    .flight-path-line { flex: 1; height: 1px; background-color: #4b5563; }
    .flight-path-icon { margin: 0 0.75rem; width: 1.25rem; height: 1.25rem; color: #FBBF24; }
    .flight-duration { font-size: 0.875rem; color: #9ca3af; margin-bottom: 0.25rem; }
    .flight-stops { font-size: 0.75rem; color: #6b7280; }
    .flight-card-separator { display: none; }
    .flight-card-details { display: flex; flex-direction: column; align-items: center; gap: 1.5rem; }
    .flight-card-airline-info { text-align: center; }
    .flight-airline-name { font-weight: 600; margin-bottom: 0.25rem; }
    .flight-airline-rating { display: flex; align-items: center; justify-content: center; gap: 0.25rem; font-size: 0.875rem; color: #9ca3af; }
    .flight-card-price-action { text-align: center; }
    .flight-price { font-size: 1.875rem; font-weight: 700; color: #FBBF24; margin-bottom: 0.5rem; }
    .max-w-4xl { max-width: 56rem; }
    .mb-12 { margin-bottom: 3rem; }

    /* --- SEAT SELECTION --- */
    .page-header-nav { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
    .back-button { color: #fff; }
    .back-button:hover { background-color: rgba(255,255,255,0.1); }
    .seat-selection-layout { display: grid; grid-template-columns: 1fr; gap: 2rem; }
    .seat-selection-map-area { grid-column: span 1; }
    .seat-selection-sidebar { display: flex; flex-direction: column; gap: 1.5rem; }
    .summary-card { border-radius: 0.75rem; padding: 1.5rem; }
    .summary-title { font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem; }
    .icon-title { display: flex; align-items: center; gap: 0.5rem; }
    .summary-row { display: flex; justify-content: space-between; align-items: center; }
    .summary-label { color: #9ca3af; }
    .summary-placeholder { color: #9ca3af; }
    .selected-seats-list { display: flex; flex-direction: column; gap: 0.75rem; }
    .selected-seat-item { display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.75rem; border-bottom: 1px solid #374151; }
    .seat-type-label { color: #9ca3af; font-size: 0.875rem; margin-left: 0.5rem; }
    .seat-price-upgrade { color: #FBBF24; }
    .price-summary-details { display: flex; flex-direction: column; gap: 0.75rem; }
    .summary-total { border-top: 1px solid #374151; padding-top: 0.75rem; }
    .total-row { font-size: 1.125rem; }
    .total-price { font-size: 1.5rem; font-weight: 700; color: #FBBF24; }
    .book-now-button { width: 100%; margin-top: 1.5rem; height: 3rem; }
    .spinner-small { width: 1rem; height: 1rem; border-radius: 50%; border: 2px solid transparent; border-bottom-color: #111827; animation: spin 1s linear infinite; }
    .seat-map-container { border-radius: 0.75rem; padding: 1.5rem; }
    .seat-map-legend { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem; justify-content: center; font-size: 0.875rem; color: #d1d5db; }
    .legend-item { display: flex; align-items: center; gap: 0.5rem; }
    .legend-box { width: 1.25rem; height: 1.25rem; border-radius: 0.375rem; }
    .seat-economy { background-color: #3b82f6; }
    .seat-premium { background-color: #8b5cf6; }
    .seat-business { background-color: #f59e0b; }
    .seat-occupied { background-color: #4b5563; }
    .seat-selected-legend { ring: 2px; ring-color: #FBBF24; border: 2px solid #FBBF24; }
    .seat-map-scroll { max-height: 50vh; overflow-y: auto; padding: 0.5rem; background-color: rgba(10,14,26,0.5); border-radius: 0.5rem; }
    .seat-class-header { text-align: center; font-weight: 600; margin-bottom: 0.75rem; }
    .business-header { color: #f59e0b; }
    .premium-header { color: #8b5cf6; }
    .economy-header { color: #3b82f6; }
    .seat-row { display: flex; align-items: center; justify-content: center; gap: 0.25rem; margin-bottom: 0.375rem; }
    .seat-row-number { width: 1.5rem; text-align: center; color: #6b7280; font-size: 0.75rem; font-family: monospace; }
    .seat-group { display: flex; gap: 0.25rem; }
    .seat-aisle { width: 1rem; }
    .seat-button { width: 1.5rem; height: 1.5rem; border-radius: 0.375rem; color: #fff; position: relative; transition: all 0.2s; border: none; }
    .seat-button.seat-available { cursor: pointer; }
    .seat-button.seat-available:hover { transform: scale(1.1); }
    .seat-button.seat-selected { ring: 2px; ring-offset-2; ring-color: #FBBF24; transform: scale(1.05); }
    .seat-button.seat-occupied { cursor: not-allowed; opacity: 0.5; background-color: #4b5563; }

    /* --- HOTELS PAGE --- */
    .hotel-card { border-radius: 1rem; overflow: hidden; display: flex; flex-direction: column; }
    .hotel-card-image-wrapper { position: relative; overflow: hidden; height: 12rem; }
    .hotel-card-image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
    .hotel-card:hover .hotel-card-image { transform: scale(1.05); }
    .hotel-card-content { padding: 1.5rem; display: flex; flex-direction: column; flex-grow: 1; }
    .hotel-card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }
    .hotel-card-location { display: flex; align-items: center; font-size: 0.875rem; color: #9ca3af; margin-bottom: 0.25rem; }
    .hotel-card-title { font-size: 1.25rem; font-weight: 700; color: #fff; }
    .hotel-card-rating { display: flex; align-items: center; gap: 0.25rem; background-color: rgba(31,41,55,0.5); padding: 0.25rem 0.5rem; border-radius: 9999px; }
    .hotel-card-description { color: #9ca3af; font-size: 0.875rem; margin-bottom: 1rem; flex-grow: 1; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .hotel-card-amenities { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
    .hotel-card-footer { display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; padding-top: 1rem; border-top: 1px solid #374151; }
    .price-label { font-size: 0.875rem; color: #9ca3af; }
    .price { font-size: 1.5rem; font-weight: 700; color: #FBBF24; }
    .price-per-night { font-size: 0.875rem; font-weight: 400; color: #9ca3af; }
    .max-w-5xl { max-width: 64rem; }

    /* --- BOOKINGS PAGE --- */
    .booking-card-header { display: flex; justify-content: space-between; align-items: flex-start; }
    .booking-date { display: flex; align-items: center; color: #9ca3af; font-size: 0.875rem; margin-top: 0.5rem; }
    .booking-card-grid { display: grid; grid-template-columns: repeat(1, 1fr); gap: 1rem; border-top: 1px solid #374151; padding-top: 1rem; }
    .booking-label { font-size: 0.875rem; color: #9ca3af; }
    .booking-value { font-weight: 500; color: #fff; }
    .booking-card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid #374151; }
    .booking-price { font-size: 1.5rem; font-weight: 700; color: #FBBF24; }
    .max-w-6xl { max-width: 72rem; }
    .capitalize { text-transform: capitalize; }

    /* --- MEDIA QUERIES --- */
    @media (min-width: 768px) {
        .section-title { font-size: 2.5rem; }
        .hero-title { font-size: 3.75rem; }
        .header-nav-desktop { display: flex; align-items: center; gap: 1rem; }
        .header-mobile-menu-trigger { display: none; }
        .header-actions-desktop { display: flex; align-items: center; gap: 0.5rem; }
        .search-form-grid { grid-template-columns: repeat(2, 1fr); }
        .hotel-search-form-grid { grid-template-columns: 2fr 1fr 1fr;align-items:center; }
        .features-grid { grid-template-columns: repeat(3, 1fr); }
        .destinations-grid { grid-template-columns: repeat(2, 1fr); }
        .flight-card-main { flex-direction: row; align-items: center; }
        .flight-card-route { grid-template-columns: 1fr auto 1fr; }
        .flight-time-location.text-right { text-align: left; }
        .flight-card-separator { display: block; width: 1px; height: 6rem; background-color: #374151; margin: 0 1.5rem; }
        .flight-card-details { flex-direction: row; justify-content: space-between; width: auto; }
        .flight-card-airline-info, .flight-card-price-action { text-align: left; }
        .seat-selection-layout { grid-template-columns: 2fr 1fr; }
        .hotel-card { flex-direction: row; }
        .hotel-card-image-wrapper { height: auto; width: 33.33%; }
        .hotel-card-content { width: 66.67%; }
        .booking-card-grid { grid-template-columns: repeat(3, 1fr); }
        .footer-grid { grid-template-columns: 2fr 1fr 1fr; }
    }
    @media (min-width: 1024px) {
        .destinations-grid { grid-template-columns: repeat(3, 1fr); }
        .search-form-grid { grid-template-columns: repeat(4, 1fr); }
    }
`;

export default globalStyles;
