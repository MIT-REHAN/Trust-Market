import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { products, getSeller } from '../utils/mockData';
import TrustBadge from '../components/TrustBadge';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === id);

    if (!product) {
        return <div className="container">Product not found</div>;
    }

    const seller = getSeller(product.sellerId);

    return (
        <div className="container" style={{ paddingTop: '20px', paddingBottom: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                {/* Image Gallery */}
                <div style={{ backgroundColor: 'white', padding: '20px', border: '1px solid #ddd', borderRadius: '4px', textAlign: 'center' }}>
                    <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '500px' }} />
                </div>

                {/* Product Info */}
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>{product.title}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', color: '#ffa41c' }}>
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" />
                            ))}
                        </div>
                        <span style={{ marginLeft: '10px', color: '#007185' }}>{product.reviewCount} ratings</span>
                    </div>

                    <div style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', padding: '15px 0', marginBottom: '20px' }}>
                        <span style={{ fontSize: '28px', color: '#B12704' }}>₹{product.price.toLocaleString('en-IN')}</span>
                    </div>

                    <p style={{ lineHeight: '1.6', marginBottom: '20px' }}>
                        {product.description || 'No description available for this product.'}
                    </p>

                    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#565959', fontSize: '14px' }}>
                            <Truck size={18} /> Fast Delivery
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#565959', fontSize: '14px' }}>
                            <RotateCcw size={18} /> 30-Day Returns
                        </div>
                    </div>
                </div>

                {/* Purchase Card & Seller Info */}
                <div className="card" style={{ height: 'fit-content' }}>
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#B12704' }}>₹{product.price.toLocaleString('en-IN')}</div>
                        <div style={{ color: '#007600', fontSize: '18px', fontWeight: 'bold', marginTop: '5px' }}>In Stock</div>
                    </div>

                    <button className="btn" style={{ width: '100%', marginBottom: '10px', borderRadius: '20px' }}>Add to Cart</button>
                    <button className="btn" style={{ width: '100%', backgroundColor: '#fa8900', borderRadius: '20px' }}>Buy Now</button>

                    <div style={{ marginTop: '20px', fontSize: '13px', color: '#565959' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '5px', marginBottom: '5px' }}>
                            <span>Ships from</span>
                            <span>Amazon</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '5px' }}>
                            <span>Sold by</span>
                            <Link to={`/seller/${seller.id}`} style={{ color: '#007185' }}>{seller.name}</Link>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fafffa', border: '1px solid #c8e6c9', borderRadius: '4px' }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <ShieldCheck size={16} color="var(--color-verified)" /> Seller Reliability
                        </div>
                        <TrustBadge score={seller.trustScore} />
                        <div style={{ marginTop: '8px', fontSize: '12px', color: '#555' }}>
                            Excellent track record (98% positive transactions)
                        </div>
                    </div>
                </div>

            </div>

            {/* Reviews Section */}
            <div style={{ marginTop: '40px', borderTop: '1px solid #ddd', paddingTop: '40px' }}>
                <h2>Customer Reviews</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                    {/* Rating Snapshot */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                            <div style={{ display: 'flex', color: '#ffa41c' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" />
                                ))}
                            </div>
                            <span style={{ marginLeft: '10px', fontSize: '18px', fontWeight: 'bold' }}>{product.rating} out of 5</span>
                        </div>
                        <div style={{ color: '#565959', fontSize: '14px' }}>{product.reviewCount} global ratings</div>

                        {/* Breakdown */}
                        <div style={{ marginTop: '20px' }}>
                            {['5 star', '4 star', '3 star', '2 star', '1 star'].map((label, idx) => (
                                <div key={label} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px', fontSize: '14px' }}>
                                    <span style={{ width: '50px', color: '#007185' }}>{label}</span>
                                    <div style={{ flex: 1, backgroundColor: '#f0f2f2', height: '20px', borderRadius: '4px', margin: '0 10px', overflow: 'hidden' }}>
                                        <div style={{ width: `${[70, 20, 5, 2, 3][idx]}%`, backgroundColor: '#ffa41c', height: '100%' }}></div>
                                    </div>
                                    <span style={{ width: '40px', textAlign: 'right', color: '#565959' }}>{[70, 20, 5, 2, 3][idx]}%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Review List */}
                    <div>
                        <h3 style={{ marginTop: 0 }}>Top Reviews</h3>
                        {[1, 2, 3].map((review) => (
                            <div key={review} style={{ marginBottom: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>U</div>
                                    <span style={{ fontSize: '13px' }}>Amazon Customer</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
                                    <div style={{ display: 'flex', color: '#ffa41c' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill="currentColor" stroke="currentColor" />
                                        ))}
                                    </div>
                                    <span style={{ marginLeft: '10px', fontWeight: 'bold', fontSize: '14px' }}>Great product!</span>
                                </div>
                                <div style={{ color: '#565959', fontSize: '12px', marginBottom: '5px' }}>Reviewed on December 20, 2025</div>
                                <div style={{ color: '#c45500', fontSize: '12px', fontWeight: 'bold', marginBottom: '10px' }}>Verified Purchase</div>
                                <p style={{ fontSize: '14px', lineHeight: '1.4' }}>
                                    This exceeded my expectations. The quality is top notch and delivery was super fast. Highly recommended!
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
