import React, { useState, useMemo } from 'react';
import { products, getSeller } from '../utils/mockData';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [minTrustScore, setMinTrustScore] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Get unique categories
    const categories = ['All', ...new Set(products.map(p => p.category))];

    // Filtering Logic
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const seller = getSeller(product.sellerId);
            const matchesTrust = seller.trustScore >= minTrustScore;
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            return matchesTrust && matchesCategory;
        });
    }, [minTrustScore, selectedCategory]);

    return (
        <div className="container animate-pop" style={{ paddingBottom: '80px' }}>
            {/* Hyper-Energetic Hero */}
            <section style={{
                padding: '80px 20px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
                color: 'white',
                borderRadius: '0 0 30px 30px',
                margin: '0 -20px 40px',
                position: 'relative',
                overflow: 'hidden',
                borderBottom: '4px solid var(--color-secondary)'
            }}>
                {/* Background Accents */}
                <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '300px', height: '300px', background: 'var(--color-secondary)', filter: 'blur(80px)', opacity: 0.2 }}></div>
                <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--color-highlight)', filter: 'blur(80px)', opacity: 0.2 }}></div>

                <h1 style={{
                    fontSize: '4rem',
                    marginBottom: '10px',
                    lineHeight: 0.9,
                    textTransform: 'uppercase',
                    color: 'white',
                    textShadow: '4px 4px 0 var(--color-highlight)'
                }}>
                    Trust<br /><span style={{ color: 'var(--color-secondary)' }}>Market.</span>
                </h1>
                <p style={{
                    fontSize: '1.5rem',
                    maxWidth: '600px',
                    margin: '20px auto 20px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500
                }}>
                    No fake reviews. No scams. <br /> Just <span style={{ borderBottom: '2px solid var(--color-accent)' }}>verified vibes</span>.
                </p>
                <p style={{
                    fontSize: '1rem',
                    maxWidth: '700px',
                    margin: '0 auto 40px',
                    color: '#ccc',
                    lineHeight: '1.5'
                }}>
                    “Our Trust Score combines identity verification, transaction history, verified reviews, and seller behavior into a transparent score out of 100—so you always know who you can trust.”
                </p>
                <button className="btn" style={{
                    padding: '16px 40px',
                    fontSize: '18px',
                    borderRadius: '99px',
                }}>
                    Start Exploring
                </button>
            </section>

            <div style={{ display: 'flex', gap: '40px', flexDirection: 'column', md: 'row' }}>
                <div className="layout-content" style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

                    {/* Sidebar Filters */}
                    <aside style={{ width: '100%', maxWidth: '300px', flexShrink: 0 }}>
                        <div className="card" style={{ position: 'sticky', top: '100px', backgroundColor: '#fff' }}>
                            <h3 style={{ fontSize: '20px', borderBottom: '2px solid #000', paddingBottom: '10px', marginBottom: '20px' }}>FILTERS</h3>

                            {/* TRUST SCORE SLIDER */}
                            <div style={{ marginBottom: '30px' }}>
                                <h4 style={{ fontSize: '14px', marginBottom: '15px', textTransform: 'uppercase' }}>Min Trust Score</h4>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', fontWeight: 'bold' }}>
                                    <span>0</span>
                                    <span style={{ color: 'var(--color-highlight)', fontSize: '18px' }}>{minTrustScore}+</span>
                                    <span>100</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={minTrustScore}
                                    onChange={(e) => setMinTrustScore(Number(e.target.value))}
                                />
                                <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
                                    Show sellers with trust score above {minTrustScore}
                                </p>
                            </div>

                            {/* Categories */}
                            <div style={{ marginBottom: '20px' }}>
                                <h4 style={{ fontSize: '14px', marginBottom: '15px', textTransform: 'uppercase' }}>Category</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {categories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(cat)}
                                            style={{
                                                padding: '6px 12px',
                                                borderRadius: '20px',
                                                border: '2px solid #000',
                                                backgroundColor: selectedCategory === cat ? '#000' : 'transparent',
                                                color: selectedCategory === cat ? '#fff' : '#000',
                                                cursor: 'pointer',
                                                fontWeight: 'bold',
                                                fontSize: '12px'
                                            }}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                            <h2 style={{ margin: 0, fontSize: '2rem' }}>FRESH DROPS ⚡️</h2>
                            <div style={{ fontWeight: 'bold' }}>{filteredProducts.length} Results</div>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                            gap: '30px'
                        }}>
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}

                            {filteredProducts.length === 0 && (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>
                                    <h3 style={{ fontSize: '24px' }}>No vibes found here. 😔</h3>
                                    <p>Try lowering the trust score filter.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
