import React, { useState, useEffect } from 'react';
import { getSimilarMedia, getYoutubeThumbnail } from '../services/tastedive';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Banner = () => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                // Fetching popular movie recommendations as "Banner" seed
                const results = await getSimilarMedia('Inception, Interstellar', 'movies');
                if (results && results.length > 0) {
                    setMovie(results[Math.floor(Math.random() * results.length)]);
                } else {
                    throw new Error("No TasteDive data");
                }
            } catch (error) {
                console.error("Banner fetch failed, using fallback:", error);
                setMovie({
                    Name: "DRAGON VS MAN",
                    Teaser: "This series uncovers the dark mysteries of jungle and stories of its survivors who fight every hidden dangers lying in their path.",
                    yID: null
                });
            }
        }
        fetchData();
    }, []);

    if (!movie) return <div style={{ height: '90vh', background: '#0d0d0d' }} />;

    const movieData = movie || {};
    const movieYid = movieData.yID || movieData.yid || null;
    const bannerImg = movieYid ? getYoutubeThumbnail(movieYid) : '';

    return (
        <div className="hero-split">
            <div className="hero-left">
                <div className="hero-tagline">
                    DOCUMENTARY | TV SHOW | KNOWLEDGE
                </div>
                <h1 className="hero-title">
                    {movie.name || movie.Name || "DRAGON VS MAN"}
                </h1>
                <div className="hero-meta">
                    2022 | DIRECTOR : HEMEN BORO | SEASON 1 (1 Episodes)
                </div>
                <p className="hero-desc">
                    {(movie.teaser || movie.Teaser) ? ((movie.teaser || movie.Teaser).substring(0, 180) + '...') : "Streaming now on KodFlix."}
                </p>
                <div className="hero-btns">
                    <button className="btn-red">
                        <Play size={20} fill="currentColor" /> STREAM NOW
                    </button>
                    <button className="btn-outline">
                        ALL EPISODES
                    </button>
                </div>
            </div>

            <div className="hero-right">
                <div className="mobile-frame" style={{ background: '#111' }}>
                    {bannerImg ? (
                        <img
                            src={bannerImg}
                            alt="Mobile Preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    ) : (
                        <div style={{ padding: '40px', textAlign: 'center', color: '#333' }}>
                            <h3 style={{ marginBottom: '20px' }}>{movie.Name}</h3>
                            <p style={{ fontSize: '0.8rem' }}>No Preview Available</p>
                        </div>
                    )}
                    <div style={{
                        position: 'absolute',
                        bottom: '40px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '85%',
                    }}>
                        <button style={{
                            width: '100%',
                            padding: '12px',
                            background: 'var(--primary)',
                            border: 'none',
                            color: 'white',
                            borderRadius: '4px',
                            fontWeight: '700',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}>
                            <Play size={16} fill="white" /> Play
                        </button>
                    </div>
                </div>

                <div style={{
                    position: 'absolute',
                    right: '-60px',
                    bottom: '100px',
                    background: 'rgba(255,255,255,0.1)',
                    padding: '10px 25px',
                    borderLeft: '4px solid var(--primary)',
                    fontWeight: '800',
                    fontSize: '1.2rem',
                    letterSpacing: '2px'
                }}>
                    18+
                </div>
            </div>
        </div>
    );
};

export default Banner;
