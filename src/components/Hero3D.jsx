/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero3D.css';

const slides = [
    {
        id: 1,
        tagline: "Elegance Redefined.",
        subtitle: "Discover our exclusive collection of premium fashion, designed for the bold and modern. Where comfort meets style.",
        image: "/images/img1.jpeg",
        btnText: "Shop Collection",
        link: "/collection/all"
    },
    {
        id: 2,
        tagline: "Effortless Charm.",
        subtitle: "Minimalist yet stunning casual wear for every occasion. Feel confident and beautiful every day.",
        image: "/images/img2.jpeg",
        btnText: "View Casuals",
        link: "/collection/campus-casuals"
    },
    {
        id: 3,
        tagline: "Festive Radiance.",
        subtitle: "Embrace the spotlight with rich embroidery and luxurious fabrics. Perfectly crafted to make you the center of attention.",
        image: "/images/img3.jpeg",
        btnText: "Shop Festive",
        link: "/collection/festive-vibes"
    },
    {
        id: 4,
        tagline: "Midnight Glamour.",
        subtitle: "Captivating party wear with modern silhouettes. Turn heads and steal hearts wherever the night takes you.",
        image: "/images/img4.jpeg",
        btnText: "View Party Wear",
        link: "/collection/party-ready"
    }
];

const Hero3D = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance the slider
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const slide = slides[currentSlide];

    return (
        <section className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={slide.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="title-gradient">{slide.tagline}</h1>
                            <p className="hero-subtitle">{slide.subtitle}</p>
                            <div className="hero-actions">
                                <Link to={slide.link} className="btn" style={{ textDecoration: 'none' }}>{slide.btnText}</Link>
                                <Link to="/collection/all" className="btn btn-outline" style={{ textDecoration: 'none' }}>View Catalog</Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div className="slider-dots">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className={`dot ${index === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="hero-image-wrapper">
                    <AnimatePresence mode='wait'>
                        <motion.img
                            key={`img-${slide.id}`}
                            src={slide.image}
                            alt={slide.tagline}
                            className="hero-animated-image glass-panel"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: [-10, 10, -10],
                            }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{
                                opacity: { duration: 0.6 },
                                scale: { duration: 0.6 },
                                y: {
                                    repeat: Infinity,
                                    duration: 6,
                                    ease: "easeInOut"
                                }
                            }}
                        />
                    </AnimatePresence>
                </div>
            </div>

            <div className="hero-bg-glow"></div>
        </section>
    );
};

export default Hero3D;
