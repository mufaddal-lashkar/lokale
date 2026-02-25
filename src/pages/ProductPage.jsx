import { useNavigate } from 'react-router-dom'

export default function ProductPage() {
    const navigate = useNavigate()

    return (
        <div style={{ background: 'var(--bg-light)', minHeight: '100vh', paddingBottom: '6rem' }}>
            {/* Breadcrumb */}
            <nav style={{ maxWidth: '80rem', margin: '0 auto', padding: '1.5rem 2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#94a3b8' }}>
                <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
                <span style={{ cursor: 'pointer' }} onClick={() => navigate('/shop')}>Handicrafts</span>
                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>chevron_right</span>
                <span style={{ color: 'var(--primary)', fontWeight: 500 }}>Hand-Burnished Terracotta Vase</span>
            </nav>

            <main style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', marginBottom: '5rem' }}>
                    {/* Images */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ aspectRatio: '4/5', width: '100%', borderRadius: '0.75rem', overflow: 'hidden', background: 'rgba(194,115,81,0.05)', position: 'relative' }}>
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRLaS-9oaVJfWEABH2L0KAqf__R5WvI6gyG-tFIIdND6H1ri_i9g4YU45FVrgzi4nTl1mFLjiYUMJVmAfuYD1qWGm3UzyAEnU66rhxWYjuyiuAeoenWk6xc9SHy6e0QMgZuSYjAEOcsZTKBSSQhqLZtZqeAqW3j1svquQFUCs9iT5sbc7Vxfj50EdZmlP8s82TudVuK-80Jq9qGimvt1PPsoeIu7NhUeXXo78g-CoCWg0Az3xZGzHgIV4fjTCR94bNcRbH8MAICQ"
                                alt="Hand-Burnished Terracotta Vase"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.625rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Bestseller</div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }} className="no-scrollbar">
                            {[
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuA_3EQ_WqJbP_WYlYCtU1sQOdJV1dd34fjxRbigjxQ7doEbkk4_LjHR3d8TJcyFF7Tt-5CO4uua2vnTVBK1Ftco5K1nrAQv4KZCkWEPjDFW3n6souMACC7wRX3sqJKzJlZ5XG_imYkAWMu4FIGxP40kbqKQQl2mnA7LxZSFa6k1ww5GnsEMdfjz0LqS70f5xskTAa2qZ13vpq2kJCFiLazt9l4IyfI280kDIOERD2ZpCgWI5uPuQTnBUYS6Eq1mcIUd2cJ4QFkPMg",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuClS--FAtrPZXSU0A15gyZFdvGHSszrptBho5RCWYrp3G_pPxw8sbFlE7-eGbPSg1h6fp3LmBwkPht1T1mQh1j2tGsJUm5Iqj5IMN39Of40FoDi33njr-fPomExbwO208Twycr5HyrmMe1Pp_SxrvVA4iGmaYOFNnHSLvDcpUh5anZFFGgubiwQO2jL1wEfvN1M9eGcM3lmpPi5vyQPFiPbZZOXe_5Fq74hBN9phDcvSgUozxxdPYaoLlsoSf76rTd-1GoMyiG1Xg",
                                "https://lh3.googleusercontent.com/aida-public/AB6AXuDhYA3kLJIOejM-w5lYSFbbPAlcu9L4rPDcCu_gWY6SsYHGeLyoODt7hodkrbGdn2kqIZnc87I5YKAaq4xzmkyVEFC0rYfNgkzc5CCeVIfn9IwT0xEP84soDClZciiR-k0Mg20hgx-_PbaCzOy2Gkj4tpfAMfdzNNre9XZLUUOXXfA8pFQ1z7Bfp2QDsE7Z3LgiSJ_4RXzfmRWqGqHaMU7RKEV8csLgDjFF5tQR27j_12tsiEWFcSkNHc4PkcX69vdJbJKDZJe_yw"
                            ].map((src, i) => (
                                <img key={i} src={src} style={{ width: '6rem', height: '6rem', borderRadius: '0.5rem', objectFit: 'cover', cursor: 'pointer', border: i === 0 ? '2px solid var(--primary)' : '1px solid transparent' }} />
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <div style={{ display: 'flex', color: '#f59e0b' }}>
                                {[1, 2, 3, 4].map(i => <span key={i} className="material-symbols-outlined" style={{ fontSize: '1rem', fontVariationSettings: "'FILL' 1" }}>star</span>)}
                                <span className="material-symbols-outlined" style={{ fontSize: '1rem', fontVariationSettings: "'FILL' 0" }}>star_half</span>
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8' }}>4.8 (124 reviews)</span>
                        </div>
                        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '1rem', color: '#0f172a' }}>Hand-Burnished Terracotta Vase</h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <span style={{ color: '#64748b' }}>by</span>
                            <span style={{ fontWeight: 700, color: 'var(--primary)', cursor: 'pointer' }} onClick={() => navigate('/artisan')}>Artisan Ramesh Kumar</span>
                            <span className="material-symbols-outlined" style={{ color: '#3b82f6', fontSize: '1.125rem' }}>verified</span>
                        </div>
                        <div style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '2rem', color: '#0f172a' }}>₹4,250</div>
                        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '2rem' }}>
                            This unique terracotta piece is hand-crafted using age-old burnishing techniques. Each vase undergoes a 48-hour firing process in traditional pit kilns, resulting in a deep, organic finish that echoes the earth it was shaped from.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(194,115,81,0.05)', borderRadius: '0.75rem', border: '1px solid rgba(194,115,81,0.1)' }}>
                                <span style={{ display: 'block', fontSize: '0.625rem', fontWeight: 700, color: 'rgba(194,115,81,0.6)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Material</span>
                                <span style={{ fontWeight: 700, color: '#1e293b' }}>River Clay</span>
                            </div>
                            <div style={{ padding: '1rem', background: 'rgba(194,115,81,0.05)', borderRadius: '0.75rem', border: '1px solid rgba(194,115,81,0.1)' }}>
                                <span style={{ display: 'block', fontSize: '0.625rem', fontWeight: 700, color: 'rgba(194,115,81,0.6)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Dimensions</span>
                                <span style={{ fontWeight: 700, color: '#1e293b' }}>12" H x 8" W</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button
                                onClick={() => navigate('/checkout')}
                                style={{
                                    width: '100%', height: '3.5rem', borderRadius: '9999px', border: 'none',
                                    background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: '1.125rem',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                                    boxShadow: '0 8px 24px rgba(194,115,81,0.3)'
                                }}
                            >
                                <span className="material-symbols-outlined">shopping_cart</span>
                                Add to Cart
                            </button>
                            <button style={{
                                width: '100%', height: '3.5rem', borderRadius: '9999px', border: '2px solid rgba(194,115,81,0.2)',
                                background: 'transparent', color: 'var(--primary)', fontWeight: 700, fontSize: '1.125rem',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem'
                            }}>
                                <span className="material-symbols-outlined">favorite</span>
                                Save to Wishlist
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs and More Content could go here */}
            </main>
        </div>
    )
}
