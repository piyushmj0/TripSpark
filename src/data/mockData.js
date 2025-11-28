// Mock Data & Entities

const mockDestinations = [
    {
        id: 1,
        name: "Bora Bora",
        country: "French Polynesia",
        description: "Experience the pinnacle of tropical luxury in overwater bungalows surrounded by turquoise lagoons.",
        image_url: "https://images.pexels.com/photos/375735/pexels-photo-375735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "island",
        price_from: 1200,
        rating: 4.9,
        popular: true,
    },
    {
        id: 2,
        name: "Kyoto",
        country: "Japan",
        description: "Wander through serene temples, vibrant shrines, and traditional geisha districts in Japan's cultural heart.",
        image_url: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "city",
        price_from: 800,
        rating: 4.8,
        popular: true,
    },
    {
        id: 3,
        name: "Swiss Alps",
        country: "Switzerland",
        description: "Conquer majestic peaks, ski down pristine slopes, and breathe in the crisp, clean mountain air.",
        image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        category: "mountain",
        price_from: 1500,
        rating: 4.9,
        popular: false,
    },
    {
        id: 4,
        name: "Santorini",
        country: "Greece",
        description: "Witness iconic sunsets over the Aegean Sea from stunning white-washed villages.",
        image_url: "https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "island",
        price_from: 950,
        rating: 4.8,
        popular: true,
    },
    {
        id: 5,
        name: "Machu Picchu",
        country: "Peru",
        description: "Explore the ancient Incan citadel set high in the Andes Mountains.",
        image_url: "https://images.pexels.com/photos/1647972/pexels-photo-1647972.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "temple",
        price_from: 700,
        rating: 4.7,
        popular: false,
    },
    {
        id: 6,
        name: "Serengeti National Park",
        country: "Tanzania",
        description: "Embark on an unforgettable safari to witness the great wildebeest migration.",
        image_url: "https://images.pexels.com/photos/175782/pexels-photo-175782.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
        category: "forest",
        price_from: 2500,
        rating: 4.9,
        popular: false,
    }
];

const mockBookings = [];

export const Destination = {
    list: async () => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return mockDestinations;
    },
};

export const Booking = {
    list: async (sortBy = '-created_date') => {
        await new Promise(resolve => setTimeout(resolve, 500));
        // Simple sort simulation
        if (sortBy === '-created_date') {
            return [...mockBookings].sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
        }
        return mockBookings;
    },
    create: async (bookingData) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const newBooking = {
            id: mockBookings.length + 1,
            created_date: new Date().toISOString(),
            status: 'confirmed', // Simulate instant confirmation
            ...bookingData,
        };
        mockBookings.push(newBooking);
        return newBooking;
    },
};

export default { Destination, Booking };
