import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, ShieldCheck } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            backgroundColor: '#000',
            color: 'white',
            padding: '20px 0',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            borderBottom: '4px solid var(--color-secondary)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Link to="/" style={{
                        color: 'var(--color-secondary)',
                        fontSize: '28px',
                        fontWeight: '900',
                        letterSpacing: '-1px',
                        textTransform: 'uppercase',
                        fontStyle: 'italic'
                    }}>
                        TrustMkt<span style={{ color: 'var(--color-highlight)' }}>.</span>
                    </Link>
                </div>

                <div style={{
                    flex: 1,
                    maxWidth: '500px',
                    display: 'flex',
                    position: 'relative'
                }}>
                    <input
                        type="text"
                        placeholder="Search the vibe..."
                        style={{
                            width: '100%',
                            padding: '12px 20px',
                            border: '2px solid var(--color-secondary)',
                            borderRadius: '999px',
                            outline: 'none',
                            background: '#1a1a1a',
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: 500
                        }}
                    />
                    <button style={{
                        position: 'absolute',
                        right: '5px',
                        top: '4px',
                        backgroundColor: 'var(--color-secondary)',
                        border: 'none',
                        height: '34px',
                        width: '34px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.1s'
                    }}>
                        <Search size={18} color="#000" strokeWidth={3} />
                    </button>
                </div>

                <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <Link to="/wishlist" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                        <Heart size={20} />
                    </Link>
                    <Link to="/" style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                        <User size={20} />
                        <span>Sign In</span>
                    </Link>
                    <Link to="/trust-transparency" style={{ color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
                        <ShieldCheck size={20} />
                        <span>Trust Score</span>
                    </Link>
                    <Link to="/cart" style={{
                        color: '#000',
                        backgroundColor: 'var(--color-accent)',
                        padding: '8px 16px',
                        borderRadius: '99px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontWeight: '900',
                        boxShadow: '4px 4px 0 #fff'
                    }}>
                        <ShoppingCart size={18} strokeWidth={2.5} />
                        <span>CART</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
