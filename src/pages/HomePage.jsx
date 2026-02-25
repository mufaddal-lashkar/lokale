import { useNavigate } from 'react-router-dom'

const categories = [
    { icon: 'home', label: 'Home Décor', active: true },
    { icon: 'apparel', label: 'Fashion' },
    { icon: 'diamond', label: 'Jewelry' },
    { icon: 'coffee_maker', label: 'Pottery' },
    { icon: 'texture', label: 'Textiles' },
    { icon: 'palette', label: 'Fine Art' },
    { icon: 'toys', label: 'Traditional Toys' },
]

export default function HomePage() {
    const navigate = useNavigate()

    return (
        <div>
            {/* Hero Section */}
            <section style={{ position: 'relative', width: '100%', minHeight: '600px', aspectRatio: '21/9', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0 }}>
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBs0flR5NHvNN-rcTirwpJrVhiRhA24yDc4nB7l42mIB_5X1Thkk7NR8Jz5v9aaG6WrJZCcCk2bCFTD2TyskOqF5kJDwZL1CMsNXQFB9f06kZjBXWOo3qLWTagkwaKECtusRQhEAr3Pb3N4oHojiDPxhogY5_MVZj53i3PBLimOH-JX3IKuoMi2Z12xj-x1j9Xakg0oKam99mT3uDz01--_N8sYq-IFUVg01DzZmPxoszP0t4ow-DgCWFFI--FUDGZzyDQD2k-faQ"
                        alt="Potter's hands shaping clay on a wheel in golden sunlight"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(30,23,20,0.8), rgba(30,23,20,0.2), transparent)' }} />
                </div>
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '56rem', padding: '0 1.5rem', textAlign: 'center', color: '#fff' }}>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
                        Crafted with Soul.<br />Delivered to Your Door.
                    </h2>
                    <p style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 300, opacity: 0.9, maxWidth: '40rem', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                        Experience the finest Indian artistry through meticulously handcrafted treasures made by local artisans across the heritage lands.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
                        <button
                            onClick={() => navigate('/shop')}
                            style={{
                                padding: '0 2.5rem', height: '3.5rem', borderRadius: '9999px', border: 'none',
                                background: 'var(--primary)', color: '#fff', fontWeight: 700, fontSize: '1.125rem',
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
                                boxShadow: '0 8px 24px rgba(194,115,81,0.4)', transition: 'transform 0.2s'
                            }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            Shop Now
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>arrow_forward</span>
                        </button>
                        <button
                            onClick={() => navigate('/seller-dashboard')}
                            style={{
                                padding: '0 2.5rem', height: '3.5rem', borderRadius: '9999px',
                                border: '2px solid rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(8px)', color: '#fff', fontWeight: 700, fontSize: '1.125rem',
                                cursor: 'pointer', transition: 'all 0.2s'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = 'var(--bg-dark)' }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff' }}
                        >
                            Become a Seller
                        </button>
                    </div>
                </div>
            </section>

            {/* Category Pills */}
            <section style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 2.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }} className="no-scrollbar">
                    {categories.map(cat => (
                        <button
                            key={cat.label}
                            onClick={() => navigate('/shop')}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem', height: '3rem', padding: '0 1.5rem',
                                borderRadius: '9999px', border: 'none', flexShrink: 0, cursor: 'pointer', fontWeight: 600,
                                fontSize: '0.875rem', transition: 'all 0.2s',
                                background: cat.active ? 'var(--primary)' : 'rgba(194,115,81,0.1)',
                                color: cat.active ? '#fff' : '#374151',
                                boxShadow: cat.active ? '0 4px 12px rgba(194,115,81,0.3)' : 'none'
                            }}
                        >
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>{cat.icon}</span>
                            <span>{cat.label}</span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Featured Banner */}
            <section style={{ maxWidth: '80rem', margin: '0 auto 4rem', padding: '0 2.5rem' }}>
                <div style={{ background: 'rgba(194,115,81,0.05)', borderRadius: '1.5rem', padding: '3rem', display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'space-between', border: '1px solid rgba(194,115,81,0.1)' }}>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--primary)', marginBottom: '0.5rem' }}>Featured Artisan</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Ananya Sharma</h3>
                        <p style={{ color: '#64748b', marginBottom: '1.5rem', maxWidth: '36rem' }}>
                            Preserving the 500-year-old tradition of hand-block printing while infusing modern minimalist patterns.
                        </p>
                        <button
                            onClick={() => navigate('/artisan')}
                            style={{
                                padding: '0.75rem 2rem', borderRadius: '9999px', border: '2px solid var(--primary)',
                                background: 'transparent', color: 'var(--primary)', fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem'
                            }}
                        >View Studio →</button>
                    </div>
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdUaVVV1eDrENqPqtp4f-6TnynQrfgMuN1YKf8Za8BJ5BEUD4h_OzFzK2o3ueSXQtzCtLufYhe2dZG4akQsKDGgZRVYhrEQP-ZOaWZcrlXyAY-v5LIFRjTiNd3LNf6Yp-I-GcTD3k-vgDi14vV2n_qBYfE91m-3Knvi_ZNxb9723HzUKrWhVLrSQjCqyX00t7IMz9HvSvikd_98G9ituT3ZxbDHaJ45BhtWknu3DfLHX7twvmSH6S5IWQU-CddPdoJVnjx-xeflg"
                        alt="Featured artisan Ananya Sharma"
                        style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', border: '4px solid rgba(194,115,81,0.3)', flexShrink: 0 }}
                    />
                </div>
            </section>

            {/* Product Teasers */}
            <section style={{ maxWidth: '80rem', margin: '0 auto 6rem', padding: '0 2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Trending Now</h3>
                    <button onClick={() => navigate('/shop')} style={{ color: 'var(--primary)', background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' }}>Shop All →</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2rem' }}>
                    {[
                        { name: 'Hand-thrown Terracotta Vase', price: '₹4,200', artisan: 'Arjun Singh • Jaipur', rating: '4.9', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIT-a2c8i9ZIAs8LMsNXhTP1KonEqg8Yqeglwl-8lPGGG2I6nuPFSKZCBjxRbPjzC_ZqsDdAWZVmVsGlIett4EulcvKZzNH1ImnYv8l-KI1OD8_agFuSeMpDoTax6jK5JerTc9fZkKDjWCTD8tXvliX7gnKDE2yEg4RBPwDu670GcXPqr3Rek4BoUKBRhBEMt9plUl2Nxd6S-Jb93QFvOgAOBpJAJzIOgEdzs-8bLbVxGXfzPaxl5YG9LL0MrVe52ColvLItUcSw' },
                        { name: 'Indigo Motif Linen Cushion', price: '₹2,850', artisan: 'Fatima Khan • Lucknow', rating: '4.8', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCabywLDy9X0oK20rtR1UY8ch9tgUn_o9iWI28kAYgXejyOD4_UpiTZpRjrENn4i8_c_q8WTQX8xUIghMdgth2Q9yqnThBv3VJbWOceGUylPsczDK7Rz0bFGIFOUDmdiSkz6ZgR4ZMBhAytl_WI9OuVPz53uMB3qlSU6z0ZW7GD0FPFwdJJw25xDbvIPvIsSCg0lM0e7bqe9VhrHwWFPv6QJVhP8GFEzlx2MtTigSDoJKi92KzUu7Q722T5q9RlFcZkrCvTluDySQ' },
                        { name: 'Hammered Brass Serving Bowl', price: '₹6,400', artisan: 'P. Ramakrishnan • Thanjavur', rating: '5.0', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX7nhOWRowsZ7ldQfML_YWvpiu1H2Dz8ho4DsPwr1eGifClIo_-1oUbpF0XeYEmftChyHaLtLCRhGteeAzjInwprnNNqby2lvsXvzXQTh_crQesIoQ67F8hTMKjBbEuYklfDCUIAyvJEWlr_HgbCoRi5FP-NcJ03VYwRr9KgIOlDe-m8arKc42-FZIq_zVOnlLVOkJ-NQ3qpFuAzybbbxO_QYds6N07sJNyCJCPxxCAe2K2EsNxEt6ykX374XEFCwj-krHosmiSw' },
                        { name: 'Pashmina Silk Embroidered Throw', price: '₹18,500', artisan: 'Zahra Mir • Srinagar', rating: '5.0', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBodS2kbsHJ31dv8amid9Zcmh76vJ4AM3kDk6HRUrdeCzOa16ox9PeVChpOPU4nrR90kt8Zepv9SXJzSALXzm5W8OKtokuGLrCspra_MLpPSFwhqq9N2omDT7O2gSwlszankhomVcoLwEeuhiC09nF9Zm13q5_obyvAagJJ-Zu854ZYehCzvzjsPoTtPfN6UId5bWTkNxzln4GToahl-iST6zLnfdNCv1MglkG_t01Ky8X6T1jGbfR1fwSUr92MD-fTj48dwF6gEw' },
                    ].map((p, i) => (
                        <div
                            key={i}
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate('/product')}
                            onMouseEnter={e => e.currentTarget.querySelector('.prod-img').style.transform = 'scale(1.08)'}
                            onMouseLeave={e => e.currentTarget.querySelector('.prod-img').style.transform = 'scale(1)'}
                        >
                            <div style={{ aspectRatio: '4/3', borderRadius: '1rem', overflow: 'hidden', background: 'rgba(194,115,81,0.07)', marginBottom: '1rem', position: 'relative' }}>
                                <img className="prod-img" src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                            </div>
                            <div style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(194,115,81,0.7)', marginBottom: '0.25rem' }}>{p.artisan}</div>
                            <h4 style={{ fontWeight: 500, fontSize: '1rem', marginBottom: '0.5rem', lineHeight: 1.3 }}>{p.name}</h4>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 600 }}>{p.price}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem' }}>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1rem' }}>star</span>
                                    <span style={{ fontWeight: 500 }}>{p.rating}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
