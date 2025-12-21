const brandNames = [
    'TechGiant', 'RetroVault', 'NeonDreams', 'UrbanThreads', 'CyberSync', 'GreenEarth', 'PixelPerfect', 'SonicBoom'
];

export const calculateTrustScore = (metrics) => {
    const {
        identityScore,      // 20%
        authenticityScore,  // 20%
        transactionScore,   // 25%
        reviewQualityScore, // 20%
        responsivenessScore // 15%
    } = metrics;

    const score = (
        (identityScore * 0.20) +
        (authenticityScore * 0.20) +
        (transactionScore * 0.25) +
        (reviewQualityScore * 0.20) +
        (responsivenessScore * 0.15)
    );

    return Math.round(score);
};

// Generate sellers with specific Trust Score profiles to ensure valid testing ranges
export const sellers = Array.from({ length: 8 }).map((_, i) => {
    let metrics;

    // Create a spread of scores: Low (<30), Medium (40-70), High (>80)
    if (i < 2) {
        // 2 Sellers with LOW scores (approx 15-30)
        metrics = {
            identityScore: 20,
            authenticityScore: Math.floor(Math.random() * 30 + 10),
            transactionScore: Math.floor(Math.random() * 30 + 10),
            reviewQualityScore: 10,
            responsivenessScore: 10
        };
    } else if (i < 5) {
        // 3 Sellers with MEDIUM scores (approx 40-70)
        metrics = {
            identityScore: 80,
            authenticityScore: Math.floor(Math.random() * 30 + 40),
            transactionScore: Math.floor(Math.random() * 20 + 50),
            reviewQualityScore: Math.floor(Math.random() * 20 + 40),
            responsivenessScore: 60
        };
    } else {
        // 3 Sellers with HIGH scores (approx 85-100)
        metrics = {
            identityScore: 100,
            authenticityScore: Math.floor(Math.random() * 10 + 90),
            transactionScore: 100,
            reviewQualityScore: Math.floor(Math.random() * 10 + 85),
            responsivenessScore: 100
        };
    }

    return {
        id: `s${i + 1}`,
        name: brandNames[i],
        metrics: metrics,
        trustScore: calculateTrustScore(metrics),
        isVerified: metrics.identityScore === 100,
        joinedDate: `202${Math.floor(Math.random() * 4)}-0${Math.floor(Math.random() * 9) + 1}-12`,
        reviewsCount: Math.floor(Math.random() * 500) + 50
    };
});

const productTemplates = [
    { title: 'Neon Sign "Bad Vibes"', category: 'Home', price: 3499, image: '/images/neon-sign.png' },
    { title: 'Vintage 90s Windbreaker', category: 'Fashion', price: 2999, image: '/images/windbreaker.png' },
    { title: 'Transparent GameBoy Color', category: 'Electronics', price: 8500, image: '/images/gameboy.png' },
    { title: 'Chunky Platform Sneakers', category: 'Fashion', price: 4500, image: '/images/sneakers.png' },
    { title: 'Retro Sunglasses', category: 'Accessories', price: 1299, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60' },
    { title: 'Mechanical Keyboard', category: 'Electronics', price: 6999, image: 'https://images.unsplash.com/photo-1587829741301-308231f8fa94?w=500&auto=format&fit=crop&q=60' },
    { title: 'Film Camera 35mm', category: 'Photography', price: 15000, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60' },
    { title: 'Vinyl Record', category: 'Music', price: 2499, image: 'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=500&auto=format&fit=crop&q=60' },
    { title: 'Modern Art Print', category: 'Art', price: 1800, image: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=500&auto=format&fit=crop&q=60' },
    { title: 'Metal Water Bottle', category: 'Home', price: 899, image: 'https://images.unsplash.com/photo-1602143407151-511191054379?w=500&auto=format&fit=crop&q=60' },
    { title: 'ANC Headphones', category: 'Electronics', price: 12999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60' },
    { title: 'Smart Watch', category: 'Electronics', price: 5499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60' },
    { title: 'Desk Chair', category: 'Home', price: 8999, image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&auto=format&fit=crop&q=60' },
    { title: 'Action Camera', category: 'Photography', price: 9999, image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=60' },
    { title: 'Gaming Mouse', category: 'Electronics', price: 3499, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=60' },
    { title: 'Oversized Hoodie', category: 'Fashion', price: 2199, image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&auto=format&fit=crop&q=60' },
    { title: 'Skateboard', category: 'Sports', price: 3200, image: 'https://images.unsplash.com/photo-1520045846254-e8a6308ba05b?w=500&auto=format&fit=crop&q=60' },
    { title: 'Travel Backpack', category: 'Accessories', price: 1999, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60' },
    { title: 'Wireless Buds', category: 'Electronics', price: 2999, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60' },
    { title: 'RGB Strip Lights', category: 'Home', price: 799, image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=500&auto=format&fit=crop&q=60' }
];

export const products = productTemplates.map((item, i) => ({
    id: `p${i + 1}`,
    ...item,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    reviewCount: Math.floor(Math.random() * 300) + 10,
    sellerId: sellers[Math.floor(Math.random() * sellers.length)].id
}));

export const getSeller = (id) => sellers.find(s => s.id === id);
