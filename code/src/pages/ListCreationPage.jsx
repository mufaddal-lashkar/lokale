import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ListCreationPage() {
    const navigate = useNavigate();
    const [images, setImages] = useState([null, null, null, null]);

    return (
        <div style={{ background: '#fcfcfb', minHeight: '100vh', paddingBottom: '6rem' }}>
            {/* Header */}
            <header style={{ borderBottom: '1px solid #e2e8f0', background: '#fff', padding: '1.5rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => navigate('/seller-dashboard')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        <span className="material-symbols-outlined" style={{ color: '#64748b' }}>arrow_back</span>
                    </button>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 900 }}>List a New Creation</h1>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 700, cursor: 'pointer' }}>Save Draft</button>
                    <button style={{ padding: '0.75rem 2rem', borderRadius: '9999px', border: 'none', background: 'var(--primary)', color: '#fff', fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 16px rgba(194,115,81,0.2)' }}>Publish Listing</button>
                </div>
            </header>

            <main style={{ maxWidth: '1000px', margin: '3rem auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
                {/* Left Column: Media */}
                <section>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>photo_camera</span>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Product Gallery</h2>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '2rem' }}>Add up to 4 high-quality photos. Use natural sunlight for the best presentation.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ gridColumn: 'span 2', aspectRatio: '4/3', border: '2px dashed rgba(194,115,81,0.2)', borderRadius: '1rem', background: 'rgba(194,115,81,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>cloud_upload</span>
                            <p style={{ fontWeight: 700, color: '#1e293b' }}>Upload Main Photo</p>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>PNG, JPG up to 10MB</p>
                        </div>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{ aspectRatio: '1', border: '2px dashed rgba(194,115,81,0.2)', borderRadius: '1rem', background: 'rgba(194,115,81,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                <span className="material-symbols-outlined" style={{ color: 'rgba(194,115,81,0.4)' }}>add_photo_alternate</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--bg-dark)', borderRadius: '1rem', color: '#fff' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>tips_and_updates</span>
                            <p style={{ fontWeight: 800, fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Photography Tip</p>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>Items with 4+ photos sell 60% faster. Try to show detail, scale (e.g. next to a hand), and the item in a lifestyle setting.</p>
                    </div>
                </section>

                {/* Right Column: Details */}
                <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>edit_note</span>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Basic Information</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Creation Title</label>
                            <input type="text" placeholder="e.g. Hand-carved Walnut Wood Bowl" style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none' }} />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Category</label>
                                <select style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', background: '#fff' }}>
                                    <option>Home Decor</option>
                                    <option>Kitchenware</option>
                                    <option>Apparel</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Technique</label>
                                <input type="text" placeholder="e.g. Wood Turning" style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none' }} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Story Behind the Piece</label>
                            <textarea placeholder="Tell your buyers about the inspiration and process..." style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none', minHeight: '150px', resize: 'vertical' }}></textarea>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Price (₹)</label>
                                <input type="number" placeholder="0.00" style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none' }} />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 700 }}>Stock Available</label>
                                <input type="number" placeholder="1" style={{ padding: '1rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', outline: 'none' }} />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
