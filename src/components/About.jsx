import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Crown, HeartHandshake, Leaf } from 'lucide-react';
import './About.css';

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="about-page">
            {/* Cinematic Hero */}
            <div className="about-hero">
                <div className="about-hero-overlay"></div>
                <motion.div
                    className="about-hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1>Shopnix</h1>
                    <p>Your Ultimate Shopping Destination</p>
                </motion.div>
            </div>

            {/* The Story */}
            <div className="story-section">
                <motion.div
                    className="story-text"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>Our Story</h2>
                    <p>Born from a passion for fashion, Shopnix was created for the modern shopper who refuses to compromise between style and affordability.</p>
                    <p>We curate the finest collections across all styles and occasions. Whether you're looking for casual everyday wear or glamorous party outfits, Shopnix bridges the gap between high fashion and accessible pricing.</p>
                    <p>The name "Shopnix" represents speed, style, and substance — bringing you lightning-fast delivery with premium quality products.</p>
                </motion.div>

                <motion.div
                    className="story-image"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <img src="/images/img1.jpeg" alt="Shopnix Heritage" />
                </motion.div>
            </div>

            {/* Craftsmanship Section */}
            <div className="craftsmanship-section">
                <motion.div
                    className="craftsmanship-image"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img src="/images/img2.jpeg" alt="Shopnix Craftsmanship" />
                </motion.div>

                <motion.div
                    className="story-text craftsmanship-text"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2>Our Craftsmanship</h2>
                    <p>Every Shopnix product is a testament to quality. From selection to delivery, we ensure that every item meets the highest standards of excellence.</p>
                    <p>Our catalog features a diverse range of styles, from contemporary designs to timeless classics — all selected to flatter every body type and suit every personality.</p>
                </motion.div>
            </div>

            {/* Core Values */}
            <div className="values-section">
                <motion.div
                    className="values-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>The Three Pillars</h2>
                </motion.div>

                <div className="values-grid">
                    <motion.div className="value-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                        <div className="value-icon"><Crown size={30} /></div>
                        <h3>Regal Quality</h3>
                        <p>We source only the highest grade fabrics. Our quality control ensures every seam and embroidery thread looks and feels genuinely premium.</p>
                    </motion.div>

                    <motion.div className="value-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                        <div className="value-icon"><HeartHandshake size={30} /></div>
                        <h3>Student First</h3>
                        <p>Our pricing model is designed directly for the university demographic. We provide luxury aesthetics scaled for a student's allowance.</p>
                    </motion.div>

                    <motion.div className="value-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                        <div className="value-icon"><Leaf size={30} /></div>
                        <h3>Conscious Comfort</h3>
                        <p>Designed for all-day wear. Our breathable cottons and georgettes guarantee you stay comfortable from dawn to dusk.</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
