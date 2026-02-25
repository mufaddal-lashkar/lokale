import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer style={{ background: 'rgba(194,115,81,0.05)', borderTop: '1px solid rgba(194,115,81,0.1)', padding: '3rem 2.5rem 2rem' }}>
            <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '3rem' }}>
                {/* Brand */}
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>filter_vintage</span>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Lokale</span>
                    </div>
                    <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7 }}>
                        Supporting traditional craftsmanship through a modern lens. Lokale connects you with the finest artisans across India.
                    </p>
                </div>

                {/* Discover */}
                <div>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--primary)', marginBottom: '1.5rem' }}>Discover</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Our Story', 'Artisans', 'The Journal', 'Gift Cards'].map(item => (
                            <li key={item}><a href="#" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem' }}
                                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                                onMouseLeave={e => e.target.style.color = '#64748b'}
                            >{item}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--primary)', marginBottom: '1.5rem' }}>Support</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {['Shipping', 'Returns', 'Track Order', 'Contact Us'].map(item => (
                            <li key={item}><a href="#" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.875rem' }}
                                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                                onMouseLeave={e => e.target.style.color = '#64748b'}
                            >{item}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--primary)', marginBottom: '1.5rem' }}>Newsletter</h4>
                    <p style={{ fontSize: '0.875rem', marginBottom: '1rem', color: '#475569' }}>Join our community for artisan stories and early access.</p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input type="email" placeholder="Email address" style={{
                            flex: 1, height: '2.5rem', padding: '0 1rem', borderRadius: '9999px',
                            border: '1px solid rgba(194,115,81,0.2)', background: 'rgba(255,255,255,0.6)',
                            fontSize: '0.875rem', outline: 'none'
                        }} />
                        <button style={{
                            background: 'var(--primary)', color: '#fff', padding: '0 1rem', borderRadius: '9999px',
                            border: 'none', fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer'
                        }}>Join</button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{
                maxWidth: '80rem', margin: '3rem auto 0', paddingTop: '2rem',
                borderTop: '1px solid rgba(194,115,81,0.1)',
                display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem',
                fontSize: '0.75rem', color: '#94a3b8'
            }}>
                <p>© 2024 Lokale Marketplace. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {['Privacy Policy', 'Terms of Service'].map(item => (
                        <a key={item} href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}
                            onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                            onMouseLeave={e => e.target.style.color = '#94a3b8'}
                        >{item}</a>
                    ))}
                </div>
            </div>
        </footer>
    )
}
