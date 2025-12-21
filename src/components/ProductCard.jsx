import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import TrustBadge from './TrustBadge';
import { getSeller } from '../utils/mockData';

const ProductCard = ({ product }) => {
    const seller = getSeller(product.sellerId);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="card"
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                position: 'relative',
                transition: 'all 0.2s cubic-bezier(0.25, 1, 0.5, 1)',
                transform: isHovered ? 'translate(-4px, -4px)' : 'none',
                boxShadow: isHovered ? 'var(--shadow-hover)' : 'var(--shadow-brutal)',
                borderColor: isHovered ? 'var(--color-highlight)' : 'var(--color-border)',
                cursor: 'pointer'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={{
                height: '240px',
                overflow: 'hidden',
                marginBottom: '16px',
                borderRadius: '8px',
                backgroundColor: '#fff',
                border: '2px solid #000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px',
                position: 'relative'
            }}>
                {/* Trust Score Badge Floating */}
                <div style={{ position: 'absolute', top: '8px', right: '8px', zIndex: 2 }}>
                    <TrustBadge score={seller.trustScore} />
                </div>

                <img
                    src={product.image}
                    alt={product.title}
                    style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        transition: 'transform 0.4s ease',
                        transform: isHovered ? 'scale(1.1) rotate(2deg)' : 'scale(1)',
                        filter: isHovered ? 'contrast(1.1)' : 'none'
                    }}
                />
            </div>

            <div style={{ marginBottom: 'auto' }}>
                <Link to={`/product/${product.id}`} style={{
                    color: 'var(--color-text)',
                    fontWeight: '900',
                    lineHeight: '1.2',
                    fontSize: '18px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    fontFamily: 'var(--font-display)',
                    textTransform: 'uppercase',
                    marginBottom: '8px'
                }}>
                    {product.title}
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>
                        {seller.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={14} fill="black" stroke="black" />
                        <span style={{ fontWeight: '800', fontSize: '14px' }}>{product.rating}</span>
                    </div>
                </div>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '16px',
                borderTop: '2px solid #eee',
                paddingTop: '16px'
            }}>
                <div style={{ fontSize: '20px', fontWeight: '900', color: '#000' }}>
                    ₹{product.price.toLocaleString('en-IN')}
                </div>
                <button className="btn" style={{
                    padding: '8px 16px',
                    fontSize: '12px',
                    backgroundColor: isHovered ? 'var(--color-secondary)' : '#000',
                    color: isHovered ? '#000' : '#fff',
                    borderColor: '#000'
                }}>
                    ADD +
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
