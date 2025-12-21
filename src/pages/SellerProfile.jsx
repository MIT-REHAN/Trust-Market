import React from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck, CheckCircle, Clock, MessageCircle, AlertTriangle, User, Package, BadgeCheck } from 'lucide-react';
import { sellers, products } from '../utils/mockData';
import ProductCard from '../components/ProductCard';
import TrustBadge from '../components/TrustBadge';

const SellerProfile = () => {
    const { sellerId } = useParams();
    const seller = sellers.find(s => s.id === sellerId);

    if (!seller) {
        return <div className="container">Seller not found</div>;
    }

    const sellerProducts = products.filter(p => p.sellerId === sellerId);
    const { metrics } = seller;

    const CircularProgress = ({ score, size = 120, strokeWidth = 10 }) => {
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const offset = circumference - (score / 100) * circumference;
        const color = score >= 80 ? 'var(--color-trust-high)' : (score >= 50 ? 'var(--color-trust-med)' : 'var(--color-trust-low)');

        return (
            <div style={{ position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="#333"
                        strokeWidth={strokeWidth}
                    />
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                    />
                </svg>
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                }}>
                    <span style={{ fontSize: '32px', fontWeight: '900', color: '#fff' }}>{score}</span>
                </div>
            </div>
        );
    };

    const MetricBar = ({ label, score, weight, icon: Icon, color }) => (
        <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ padding: '6px', borderRadius: '50%', backgroundColor: color + '20' }}>
                        <Icon size={16} color={color} strokeWidth={3} />
                    </div>
                    <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{label}</span>
                    {score > 95 && (
                        <span style={{
                            display: 'flex', alignItems: 'center', gap: '3px',
                            fontSize: '10px', backgroundColor: color, color: '#fff',
                            padding: '2px 6px', borderRadius: '99px', fontWeight: '900'
                        }}>
                            <BadgeCheck size={10} /> VERIFIED
                        </span>
                    )}
                </div>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#666' }}>Weight: {weight}%</span>
            </div>
            <div style={{ height: '12px', backgroundColor: '#eee', borderRadius: '6px', overflow: 'hidden', border: '1px solid #000' }}>
                <div
                    style={{
                        width: `${score}%`,
                        height: '100%',
                        backgroundColor: color,
                        borderRadius: '4px',
                        transition: 'width 1s ease-out'
                    }}
                />
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', marginTop: '4px', fontWeight: 'bold' }}>
                {score}/100
            </div>
        </div>
    );

    return (
        <div className="container animate-pop" style={{ padding: '40px 0', paddingBottom: '80px' }}>
            {/* Overview Card */}
            <div className="card" style={{
                marginBottom: '40px',
                borderTop: '6px solid var(--color-secondary)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '40px',
                alignItems: 'center'
            }}>
                <div style={{ flex: 1 }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '10px', textTransform: 'uppercase' }}>{seller.name}</h1>
                    <div style={{ color: 'var(--color-text-muted)', fontSize: '16px', fontWeight: '500' }}>
                        Joined {seller.joinedDate} • {seller.reviewsCount} Verified Reviews
                    </div>
                </div>

                <div style={{
                    textAlign: 'center',
                    backgroundColor: '#000',
                    color: '#fff',
                    padding: '30px',
                    borderRadius: '16px',
                    boxShadow: '8px 8px 0 var(--color-highlight)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    minWidth: '200px'
                }}>
                    <div style={{ fontSize: '14px', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Trust Score</div>
                    <CircularProgress score={seller.trustScore} />
                    <div style={{ fontSize: '12px', opacity: 0.8, fontWeight: 'bold' }}>EXCELLENT</div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>

                {/* Detailed Breakdown */}
                <div>
                    <h2 style={{ fontSize: '24px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        Why trust this seller?
                        <ShieldCheck size={24} color="var(--color-trust-high)" />
                    </h2>

                    <div className="card" style={{ padding: '30px' }}>
                        <p style={{ marginBottom: '30px', fontSize: '14px', lineHeight: '1.6' }}>
                            Our transparent Trust Score is calculated using 5 key factors.
                            Here is exactly how {seller.name} performs in each category.
                        </p>

                        <MetricBar
                            label="Identity Verification"
                            score={metrics.identityScore}
                            weight={20}
                            icon={User}
                            color="#00c853" // Green
                        />

                        <MetricBar
                            label="Transaction History"
                            score={metrics.transactionScore}
                            weight={25}
                            icon={Clock}
                            color="#2962ff" // Blue
                        />

                        <MetricBar
                            label="Store Authenticity"
                            score={metrics.authenticityScore}
                            weight={20}
                            icon={Package}
                            color="#aa00ff" // Purple
                        />

                        <MetricBar
                            label="Review Quality"
                            score={metrics.reviewQualityScore}
                            weight={20}
                            icon={MessageCircle}
                            color="#ff6d00" // Orange
                        />

                        <MetricBar
                            label="Responsiveness"
                            score={metrics.responsivenessScore}
                            weight={15}
                            icon={CheckCircle}
                            color="#ff00ff" // Magenta/Pink for Gen Z vibe
                        />

                    </div>
                </div>

                {/* Products */}
                <div>
                    <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Products from {seller.name}</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                        {sellerProducts.length > 0 ? (
                            sellerProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            <div className="card" style={{ padding: '20px', textAlign: 'center' }}>
                                No other products listed.
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SellerProfile;
