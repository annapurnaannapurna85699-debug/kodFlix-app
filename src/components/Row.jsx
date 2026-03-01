import React, { useState, useEffect } from 'react';
import { getSimilarMedia, getYoutubeThumbnail } from '../services/tastedive';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Row = ({ title, query }) => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const results = await getSimilarMedia(query, 'movie');
                if (results && results.length > 0) {
                    setMovies(results);
                } else {
                    throw new Error("No TasteDive data");
                }
            } catch (error) {
                console.error("Row fetch failed, using fallbacks:", error);
                setMovies([
                    { Name: 'Puzzle Eye', yID: null },
                    { Name: 'Taiwan Fury', yID: null },
                    { Name: 'WAR', yID: null },
                    { Name: 'Rider\'s Storm', yID: null },
                ]);
            }
        }
        fetchData();
    }, [query]);

    return (
        <div style={{ padding: '0 5% 60px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 className="section-title" style={{ margin: 0 }}>{title}</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={{ background: 'none', border: '1px solid #333', color: '#666', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <ChevronLeft size={20} />
                    </button>
                    <button style={{ background: 'none', border: '1px solid #333', color: '#666', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '30px'
            }}>
                {movies.slice(0, 4).map((movie, idx) => {
                    const mYid = movie.yID || movie.yid;
                    const mName = movie.name || movie.Name;

                    return (
                        <div key={idx} style={{ cursor: 'pointer', transition: 'transform 0.3s' }} className="movie-card">
                            <div style={{
                                height: '320px',
                                borderRadius: '12px',
                                overflow: 'hidden',
                                marginBottom: '15px',
                                backgroundColor: '#1a1a1a',
                                boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
                                position: 'relative'
                            }}>
                                {mYid ? (
                                    <img
                                        src={getYoutubeThumbnail(mYid)}
                                        alt={mName}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div style={{
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '20px',
                                        textAlign: 'center',
                                        color: '#444',
                                        fontWeight: '700'
                                    }}>
                                        {mName}
                                    </div>
                                )}
                            </div>
                            <p style={{
                                fontSize: '0.95rem',
                                fontWeight: '600',
                                color: 'var(--text-main)',
                                textAlign: 'center'
                            }}>
                                {mName}
                            </p>
                        </div>
                    );
                })}
            </div>

            <style>{`
        .movie-card:hover { transform: translateY(-10px); }
      `}</style>
        </div>
    );
};

export default Row;
