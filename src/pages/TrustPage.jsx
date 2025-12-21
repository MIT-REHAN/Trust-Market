import React from 'react';
import { ShieldCheck, UserCheck, Store, History, Star, MessageSquare, AlertTriangle, TrendingUp } from 'lucide-react';

export default function TrustPage() {
    const factors = [
        {
            title: "Identity Verification",
            weight: "20%",
            icon: UserCheck,
            description: "Verifies government ID, phone, email, and selfie checks to ensure the seller is a real person."
        },
        {
            title: "Store & Product Authenticity",
            weight: "20%",
            icon: Store,
            description: "Authenticity checks on store photos, product images, and description consistency."
        },
        {
            title: "Transaction History",
            weight: "25%",
            icon: History,
            description: "Measures successful orders, low dispute rates, and reliable shipping history."
        },
        {
            title: "Reviews Quality",
            weight: "20%",
            icon: Star,
            description: "Analyzes reviews from verified buyers only. AI filters out fake or suspicious patterns."
        },
        {
            title: "Responsiveness & Behavior",
            weight: "15%",
            icon: MessageSquare,
            description: "Tracks response times to messages, shipping speed, and complaint resolution."
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1000px' }}>
            <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#0F1111' }}>How Our Trust Scoring Works</h1>
                <p style={{ fontSize: '1.2rem', color: '#565959', maxWidth: '800px', margin: '0 auto' }}>
                    We believe in transparency. Our explainable Trust Score (0–100) helps you identify reliable sellers at a glance.
                    Scores update automatically based on real verified data.
                </p>
            </div>

            {/* Main Score Visual */}
            <div className="card" style={{ marginBottom: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '3rem' }}>
                <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Circular Progress Placeholder */}
                    <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                        <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#eee"
                            strokeWidth="3"
                        />
                        <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="var(--color-success)"
                            strokeWidth="3"
                            strokeDasharray="85, 100" // Mock 85%
                        />
                    </svg>
                    <div style={{ position: 'absolute', textAlign: 'center' }}>
                        <span style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-success)' }}>85</span>
                        <div style={{ fontSize: '0.9rem', color: '#565959' }}>Trust Score</div>
                    </div>
                </div>
                <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>Visualizing Trust</h3>
                    <p style={{ color: '#565959' }}>A high score means the seller has verified their identity, sells authentic items, and keeps customers happy.</p>
                </div>
            </div>

            {/* Breakdown Section */}
            <div style={{ marginBottom: '3rem' }}>
                <h2 style={{ paddingBottom: '1rem', borderBottom: '1px solid #ddd', marginBottom: '2rem' }}>Trust Score Calculation Breakdown</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {factors.map((factor, idx) => (
                        <div key={idx} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ backgroundColor: 'rgba(0,113,133,0.1)', padding: '10px', borderRadius: '50%' }}>
                                <factor.icon size={24} color="var(--color-secondary)" />
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.1rem' }}>{factor.title}</h3>
                                    <span style={{ fontWeight: 'bold', color: 'var(--color-secondary)', backgroundColor: '#e7f4f5', padding: '2px 8px', borderRadius: '4px', fontSize: '0.85rem' }}>
                                        {factor.weight}
                                    </span>
                                </div>
                                <p style={{ fontSize: '0.95rem', color: '#565959', lineHeight: '1.4' }}>{factor.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* AI Detection Section */}
            <div style={{ backgroundColor: '#fff9f9', border: '1px solid #facccc', borderRadius: '8px', padding: '2rem', marginBottom: '3rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <AlertTriangle size={32} color="#cc3300" />
                    <h2 style={{ color: '#cc3300', margin: 0 }}>Fake & AI-Generated Review Detection</h2>
                </div>
                <p style={{ marginBottom: '1.5rem', color: '#333' }}>
                    We use advanced AI to protect our community. Reviews that show signs of being fake, spam, or AI-generated are flagged immediately.
                </p>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #eee' }}>
                        <TrendingUp size={20} color="#565959" />
                        <span><strong>Artificial Patterns:</strong> Detects identifying repeated wording and unnatural spikes in ratings.</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', backgroundColor: 'white', borderRadius: '4px', border: '1px solid #eee' }}>
                        <AlertTriangle size={20} color="#e67a00" />
                        <span><strong>Flagged Reviews:</strong> Suspicious reviews are labeled <span style={{ backgroundColor: '#ffebeb', border: '1px solid #cb2d2d', color: '#cb2d2d', padding: '2px 6px', fontSize: '0.8rem', borderRadius: '4px', fontWeight: 'bold' }}>Potential AI</span> and excluded from the Trust Score.</span>
                    </div>
                </div>
            </div>

            {/* Pricing / Currency Note for User Context - Implicitly handled in other components, but can add a note here if relevant */}
        </div>
    );
}
