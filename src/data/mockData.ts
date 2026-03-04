export interface Property {
    id: string;
    title: string;
    price: number;
    location: string;
    beds: number;
    baths: number;
    sqft: number;
    image: string;
    type: 'House' | 'Apartment' | 'Villa';
    featured: boolean;
    description: string;
}

export interface User {
    name: string;
    email: string;
    avatar: string;
    role: 'admin' | 'user';
    wishlist: string[];
    cart: string[];
}

export const MOCK_PROPERTIES: Property[] = [
    {
        id: '1',
        title: 'Modern Sunset Villa',
        price: 1250000,
        location: 'Malibu, California',
        beds: 4,
        baths: 3,
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1471&auto=format&fit=crop',
        type: 'Villa',
        featured: true,
        description: 'A stunning modern villa with panoramic ocean views and state-of-the-art amenities.'
    },
    {
        id: '2',
        title: 'Skyline Luxury Apartment',
        price: 850000,
        location: 'Manhattan, New York',
        beds: 2,
        baths: 2,
        sqft: 1500,
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1470&auto=format&fit=crop',
        type: 'Apartment',
        featured: true,
        description: 'Experience city living at its finest in this high-floor luxury apartment.'
    },
    {
        id: '3',
        title: 'Nordic Forest Retreat',
        price: 540000,
        location: 'Oslo, Norway',
        beds: 3,
        baths: 2,
        sqft: 1800,
        image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1465&auto=format&fit=crop',
        type: 'House',
        featured: false,
        description: 'A cozy minimalist house nestled in the heart of the forest.'
    },
    {
        id: '4',
        title: 'Azure Coast Mansion',
        price: 4200000,
        location: 'Nice, France',
        beds: 6,
        baths: 5,
        sqft: 5500,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1475&auto=format&fit=crop',
        type: 'Villa',
        featured: true,
        description: 'An expansive estate on the French Riviera with private pool and gardens.'
    },
    {
        id: '5',
        title: 'Crystal Lake Estate',
        price: 3200000,
        location: 'Lake Tahoe, Nevada',
        beds: 5,
        baths: 4,
        sqft: 4200,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1470&auto=format&fit=crop',
        type: 'House',
        featured: true,
        description: 'Breathtaking lakefront property with private dock and custom stonework.'
    },
    {
        id: '6',
        title: 'Urban Zenith Penthouse',
        price: 1850000,
        location: 'Chicago, Illinois',
        beds: 3,
        baths: 3,
        sqft: 2400,
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1470&auto=format&fit=crop',
        type: 'Apartment',
        featured: false,
        description: 'Modern duplex penthouse with floor-to-ceiling windows and city views.'
    },
    {
        id: '7',
        title: 'Whispering Pines Cabin',
        price: 650000,
        location: 'Aspen, Colorado',
        beds: 3,
        baths: 2,
        sqft: 1900,
        image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1470&auto=format&fit=crop',
        type: 'House',
        featured: false,
        description: 'Classic rustic charm with all modern comforts in the heart of Aspen.'
    },
    {
        id: '8',
        title: 'Royal Marbella Villa',
        price: 5500000,
        location: 'Marbella, Spain',
        beds: 7,
        baths: 6,
        sqft: 7200,
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1374&auto=format&fit=crop',
        type: 'Villa',
        featured: true,
        description: 'Ultra-exclusive villa with cinema room, wine cellar, and spectacular gardens.'
    },
    {
        id: '9',
        title: 'Tokyo Neon Studio',
        price: 1200000,
        location: 'Shibuya, Tokyo',
        beds: 1,
        baths: 1,
        sqft: 950,
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1380&auto=format&fit=crop',
        type: 'Apartment',
        featured: false,
        description: 'Chic urban studio in the heart of Shibuya, perfect for city professionals.'
    }
];

export const MOCK_USER: User = {
    name: 'Emma Anderson',
    email: 'emma@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1374&auto=format&fit=crop',
    role: 'admin',
    wishlist: ['1', '2'],
    cart: []
};

export const ANALYTICS_DATA = [
    { name: 'Jan', views: 4000, leads: 2400 },
    { name: 'Feb', views: 3000, leads: 1398 },
    { name: 'Mar', views: 2000, leads: 9800 },
    { name: 'Apr', views: 2780, leads: 3908 },
    { name: 'May', views: 1890, leads: 4800 },
    { name: 'Jun', views: 2390, leads: 3800 },
];
