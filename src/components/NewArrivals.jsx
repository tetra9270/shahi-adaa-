import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Instagram, Check } from 'lucide-react';
import QuickView from './QuickView';
import './NewArrivals.css'; // Requires custom styles for the masonry lookbook
import './CollectionPage.css'; // Reusing some base styles

const newArrivalsData = [
    {
        _id: 'na1',
        name: 'Midnight Velvet Elegance',
        price: 3499,
        category: 'Premium Collection',
        image: '/images/img1.jpeg',
        hoverImage: '/images/img2.jpeg',
        description: 'Command the room in this ultra-premium piece. Perfect for parties and elegant evenings.',
        isLarge: true
    },
    {
        _id: 'na2',
        name: 'Blush Rose Shimmer',
        price: 2899,
        category: 'Silk Blend',
        image: '/images/img2.jpeg',
        hoverImage: '/images/img3.jpeg'
    },
    {
        _id: 'na3',
        name: 'Golden Hour Glow',
        price: 1999,
        category: 'Festive Wear',
        image: '/images/img3.jpeg',
        hoverImage: '/images/img4.jpeg'
    },
    {
        _id: 'na4',
        name: 'Ivory Cascade Straight',
        price: 1599,
        category: 'Cotton Blend',
        image: '/images/img4.jpeg',
        hoverImage: '/images/img5.jpeg'
    },
    {
        _id: 'na5',
        name: 'Sunflower Charm A-Line',
        price: 1299,
        category: 'Cotton',
        image: '/images/img5.jpeg',
        hoverImage: '/images/img1.jpeg'
    }
];

const NewArrivals = () => {
    const [quickViewProduct, setQuickViewProduct] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="new-arrivals-page">
            {/* Cinematic Hero Header */}
            <div className="new-arrivals-hero">
                <motion.div
                    className="new-arrivals-header-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1>The Edit</h1>
                    <p>AW '26 | LATEST DROPS</p>
                </motion.div>
            </div>

            <div className="container" style={{ paddingBottom: '80px' }}>
                <div style={{ textAlign: 'center', marginTop: '60px', marginBottom: '20px' }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: 'var(--text-main)' }}>Curated For The Bold</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '15px auto' }}>Be the first to step out in our latest premium designs. Limited quantities available.</p>
                </div>

                {/* Magazine-Style Lookbook Grid */}
                <div className="lookbook-grid">
                    {newArrivalsData.map((product, index) => (
                        <motion.div
                            key={product._id}
                            className="lookbook-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            onClick={() => setQuickViewProduct(product)}
                        >
                            <img src={product.image} alt={product.name} />
                            <div className="lookbook-overlay">
                                <h3>{product.name}</h3>
                                <span className="price">₹{product.price}</span>
                                <button className="shop-btn">
                                    <ShoppingBag size={16} style={{ display: 'inline', marginRight: '5px', verticalAlign: 'text-bottom' }} />
                                    Quick Shop
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Premium Fabric Spotlight Section */}
            <div className="fabric-spotlight">
                <motion.div
                    className="fabric-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3>The AW '26 Textures</h3>
                    <p>This season is defined by movement and light. We've sourced the most breathable cottons for your 9AM lectures and the richest silks for your evening events. Every piece is designed to feel as luxurious as it looks.</p>

                    <div className="fabric-features">
                        <div className="fabric-feature-item"><Check color="#F8E7CD" /> 100% Breathable Cotton Blends</div>
                        <div className="fabric-feature-item"><Check color="#F8E7CD" /> Fluid Georgette for effortless drape</div>
                        <div className="fabric-feature-item"><Check color="#F8E7CD" /> Hand-finished Zari Embroidery</div>
                    </div>
                </motion.div>

                <motion.div
                    className="fabric-images"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="fabric-img-wrap">
                        <img src="/images/img4.jpeg" alt="Fashion Texture" />
                    </div>
                    <div className="fabric-img-wrap offset">
                        <img src="/images/img5.jpeg" alt="Premium Fabric" />
                    </div>
                </motion.div>
            </div>

            {/* Spotted on Campus (Instagram Feed) */}
            <div className="spotted-section">
                <div className="container">
                    <motion.div
                        className="spotted-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Spotted on Campus</h3>
                        <p style={{ color: 'var(--text-muted)' }}>How the #Shopnix girls are styling the latest drop. Tag us to be featured.</p>
                    </motion.div>

                    <div className="spotted-grid">
                        {[
                            '/images/img1.jpeg',
                            '/images/img2.jpeg',
                            '/images/img3.jpeg',
                            '/images/img4.jpeg'
                        ].map((imgUrl, idx) => (
                            <motion.div
                                key={idx}
                                className="spotted-item"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                            >
                                <img src={imgUrl} alt="User styled kurti" />
                                <div className="spotted-overlay">
                                    <Instagram size={32} className="spotted-icon" />
                                    <span style={{ fontWeight: '600', letterSpacing: '1px' }}>SHOP THE LOOK</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <QuickView
                isOpen={!!quickViewProduct}
                product={quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </div>
    );
};

export default NewArrivals;
