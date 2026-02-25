import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ArtisanProfilePage() {
    const navigate = useNavigate();

    return (
        <div style={{ background: 'var(--bg-light)', minHeight: '100vh', paddingBottom: '6rem' }}>
            <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 2.5rem' }}>
                {/* Profile Header / Banner */}
                <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', marginBottom: '3rem' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(30,23,20,0.7), transparent)', zIndex: 10 }}></div>
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv_7GP1V2EC3voqhON5zWbsRIdVGCc8kyX_QlvXXLWvMyT5b8asRso9MK-mAPdjwslE-uDRB7lYsbdhnAKJyg45bts88UEXjUD1kx87XbDKf4sdkVOvgQnzk-IJ-KAxWmV2XKXkJsKwTKxpDnR8TMjWsI1W5DnG1GlVfxOsW4zkrR7epSLhFfSbyr3H24Ioi9ETkZ-CYQSfzj0kGlRRKq2fd8qYA-v6gygJRUjiFnMACzMHQynbx7tyLW2VxbDoQF-gdev0e2brQ"
                        alt="Artisan Studio"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', bottom: '2.5rem', left: '2.5rem', zIndex: 20, color: '#fff' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                            <span style={{ background: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Master Artisan</span>
                            <div style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <span className="material-symbols-outlined" style={{ color: '#fbbf24', fontSize: '1rem' }}>star</span>
                                5.0 Rating
                            </div>
                        </div>
                        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '0.5rem', lineHeight: 1 }}>Ananya Sharma</h1>
                        <p style={{ fontSize: '1.125rem', opacity: 0.9, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>location_on</span>
                            Jaipur, Rajasthan • Verified Studio
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
                    {/* Main Content Area */}
                    <div style={{ flex: 1, minWidth: '320px' }}>
                        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', marginBottom: '3rem' }}>
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdUaVVV1eDrENqPqtp4f-6TnynQrfgMuN1YKf8Za8BJ5BEUD4h_OzFzK2o3ueSXQtzCtLufYhe2dZG4akQsKDGgZRVYhrEQP-ZOaWZcrlXyAY-v5LIFRjTiNd3LNf6Yp-I-GcTD3k-vgDi14vV2n_qBYfE91m-3Knvi_ZNxb9723HzUKrWhVLrSQjCqyX00t7IMz9HvSvikd_98G9ituT3ZxbDHaJ45BhtWknu3DfLHX7twvmSH6S5IWQU-CddPdoJVnjx-xeflg"
                                alt="Portrait"
                                style={{ width: '8rem', height: '8rem', borderRadius: '50%', border: '4px solid #fff', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', objectFit: 'cover' }}
                            />
                            <p style={{ fontSize: '1.25rem', color: '#4b5563', fontWeight: 300, lineHeight: 1.6, marginTop: '1rem' }}>
                                "Preserving the 500-year-old tradition of hand-block printing while infusing modern minimalist patterns. Every piece tells the story of our ancestors' hands."
                            </p>
                        </div>

                        {/* Navigation Tabs */}
                        <div style={{ borderBottom: '1px solid rgba(194,115,81,0.1)', marginBottom: '2.5rem', display: 'flex', gap: '3rem' }}>
                            <button style={{ paddingBottom: '1rem', borderBottom: '2px solid var(--primary)', color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.05em', cursor: 'pointer', background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>grid_view</span>
                                ALL PRODUCTS
                            </button>
                            <button style={{ paddingBottom: '1rem', borderBottom: '2px solid transparent', color: '#9ca3af', fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.05em', cursor: 'pointer', background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>person</span>
                                ABOUT
                            </button>
                        </div>

                        {/* Product Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2.5rem' }}>
                            {[
                                { name: 'Indigo Flora Scarf', price: '₹2,450', info: 'Organic Cotton • Hand-dyed', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGlXw1QynKaTUU8sw6wZkwBgFWBIM1WIdL6Z4xk2jDnEgcjdDf2FLBvuEafoo9YYNOSX1CKcJCMl0_5HX3xXzEOxXpLwk8e9KjnqhdU1ZxbpbgwmjlIGfk7BgDi24O0tq-2QO1PcsWt-G4f0GoWJoYa02z_kgzj2LJ1m8XevnOHnXz5l6kwvvYedi6rnjc1OrD2lDNrJEubuYJd-mSLNLaHk0W17nEztgqBfFsSFZ5vN5cGRo2p5CfI1znK-RsvQNy1WiyeA7oBQ' },
                                { name: 'Heritage Cushion Set', price: '₹4,200', info: 'Raw Linen • Set of 2', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-ag4YWjDjE7xATNLWhvVeJtA5egZwdKJxAxxhn-DkUEEPBrihDOwlSW1O1bMp6_jpaPfQYeQ0TzwTB9WEA7cNa3osHcLWKsjaPdpo0uJplYurHYPpNPoer9eBUn_aeDG7f88T1Z08tY7gzpTD9HOza43jk-I2uFFKf_OQFRyDrpG8ANDnpsa6XvQDDYuHtLnLkjUw4MchV4BoF3U0wAFmoBMyh-qSMYVbXfoxek1lV71S552-x3hC2WXs_a3UkaOvvbp3IC5t7A' },
                                { name: 'Artisan Table Runner', price: '₹1,850', info: 'Sustainable Jute • Hand-woven', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlKqtgguFVDgei8F7AsiB1y0HCmTZyNnun_sI9Il7NjWFGoTBkjPIbxmsBV_EiacVYdY0EbXGnSXCoiQ0N1uYCqBzcw4Z-eC5Sm8eHIfJiMwRsAdjxr-42dFYWBgJKEF7qKMnenDc9e7Jb8OjgUgpswrfKA1LCEXZv5iTi2OzkAY-x-J6R9i9YP9VHeUl5MMxFLGDtITkhsckty1Y5zb5pnRV_121DdXDx8eA1wGFYt1BuEN0Vp8vbVCOCtsYOJTYbL7GKmyCFFw' },
                                { name: 'Jaipur Red Wall Hanging', price: '₹7,900', info: 'Wool Blend • Vegetable Dyes', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVlqFjFoeV8Q5SYl2inmSnXcsS4-2b5pQFHD_ZNNofxyH2AvRZO68FWGejP8Hle2XAB64BMO-RrihUY7aB3VODMMfZmPozzgVzVBPmgSPkDDSH3nKLQSNENAditsgtSPShh6DSUwyum2OqlVTE6nhhXIGNN2RMx_n8DbHz3ArvjZV1Z-esYk4TQOgTnwk2SGK0a5C7Hp9rNTwETFtkADMJ0IqoE7d4i_kUNQMBl71Xd13x-fGB-OEaoxerJqLb0DJHlBfLUTSCGg' },
                            ].map((p, i) => (
                                <div key={i} style={{ cursor: 'pointer' }} onClick={() => navigate('/product')}>
                                    <div style={{ aspectRatio: '4/5', borderRadius: '1rem', overflow: 'hidden', background: 'rgba(194,115,81,0.05)', marginBottom: '1rem' }}>
                                        <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <h3 style={{ fontWeight: 800, fontSize: '1.125rem', marginBottom: '0.25rem', color: '#1e293b' }}>{p.name}</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.75rem' }}>{p.info}</p>
                                    <p style={{ fontWeight: 800, color: 'var(--primary)' }}>{p.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <aside style={{ width: '320px', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <div style={{ background: '#fff', borderRadius: '1.25rem', padding: '2rem', border: '1px solid rgba(194,115,81,0.1)', boxShadow: '0 20px 40px rgba(194,115,81,0.05)' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, marginBottom: '1rem' }}>Support Ananya</h3>
                            <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.6, marginBottom: '1.5rem' }}>By purchasing directly, 85% of the profits go straight to the artisan and their local community in Jaipur.</p>
                            <button style={{ width: '100%', height: '3.5rem', borderRadius: '9999px', background: 'var(--primary)', color: '#fff', fontWeight: 800, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem', boxShadow: '0 10px 20px rgba(194,115,81,0.2)' }}>
                                <span className="material-symbols-outlined">favorite</span>
                                Follow Artisan
                            </button>
                            <button style={{ width: '100%', height: '3.5rem', borderRadius: '9999px', background: '#f8fafc', color: '#1e293b', fontWeight: 800, border: '1px solid #e2e8f0', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <span className="material-symbols-outlined">mail</span>
                                Message
                            </button>
                        </div>

                        <div style={{ background: 'rgba(194,115,81,0.05)', borderRadius: '1.25rem', padding: '1.5rem', border: '1px solid rgba(194,115,81,0.1)' }}>
                            <h4 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(194,115,81,0.5)', marginBottom: '1.25rem' }}>Quick Stats</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span style={{ color: '#64748b' }}>Experience</span>
                                    <span style={{ fontWeight: 800 }}>15 Years</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span style={{ color: '#64748b' }}>Products Sold</span>
                                    <span style={{ fontWeight: 800 }}>1,240+</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span style={{ color: '#64748b' }}>Response Time</span>
                                    <span style={{ fontWeight: 800 }}>&lt; 2 hours</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ width: '100%', height: '200px', borderRadius: '1.25rem', overflow: 'hidden', border: '1px solid rgba(194,115,81,0.1)' }}>
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp7sT9b52j_SOKs8uNF2xvTRSYxLhC4ElU9B7rLYHHbhDdxfxP4T6WeXV1Z0vsCrsmb9tTnt6fcAeBRkBpAW2qboV7ETCuL2IJzYqbv2UBD_E7T0IFjIYF3hRoVoU_-xD4autTtyeA_usQPhXa1zlPINQwZZJFkz98sRnGG5ELotnGdj72UaVsWiq3Qk1Sal3zvCFR0SJ8Z6vXSdgz9iXOsVMSYJ6exFCQlthjdgHVTM2S9X-owIsuRboQ7DLa9h8k99uAYludHA"
                                alt="Map"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
}
