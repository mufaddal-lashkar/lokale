import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

    return (
        <header style={{
            position: 'sticky', top: 0, zIndex: 50,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderBottom: '1px solid rgba(194,115,81,0.1)',
            background: 'rgba(248,247,246,0.85)',
            backdropFilter: 'blur(12px)',
            padding: '1rem 2.5rem',
            gap: '1.5rem'
        }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '2rem' }}>filter_vintage</span>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '-0.02em' }}>Lokale</span>
                </Link>
                {/* Desktop Nav */}
                <nav style={{ display: 'flex', gap: '2rem' }} className="desktop-nav">
                    {[
                        { label: 'Home', to: '/' },
                        { label: 'Shop', to: '/shop' },
                        { label: 'Artisans', to: '/artisan' },
                        { label: 'Seller Hub', to: '/seller-dashboard' },
                    ].map(link => (
                        <Link key={link.to} to={link.to} style={{
                            textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500,
                            color: '#475569', transition: 'color 0.2s'
                        }}
                            onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                            onMouseLeave={e => e.target.style.color = '#475569'}
                        >{link.label}</Link>
                    ))}
                </nav>
            </div>

            {/* Right Side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, justifyContent: 'flex-end' }}>
                {/* Search */}
                <label style={{ position: 'relative', display: 'flex', alignItems: 'center', maxWidth: '18rem', width: '100%' }}>
                    <span className="material-symbols-outlined" style={{
                        position: 'absolute', left: '0.75rem', color: '#94a3b8', fontSize: '1.25rem', pointerEvents: 'none'
                    }}>search</span>
                    <input
                        type="text"
                        placeholder="Search handcrafted art..."
                        style={{
                            width: '100%', height: '2.5rem', paddingLeft: '2.5rem', paddingRight: '1rem',
                            borderRadius: '9999px', border: 'none', background: 'rgba(194,115,81,0.07)',
                            fontSize: '0.875rem', outline: 'none', color: '#1e293b'
                        }}
                    />
                </label>
                {/* Icons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                        onClick={() => navigate('/checkout')}
                        style={{
                            position: 'relative', width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                            border: 'none', background: 'rgba(194,115,81,0.07)', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151'
                        }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>shopping_cart</span>
                        <span style={{
                            position: 'absolute', top: '-4px', right: '-4px', width: '1.25rem', height: '1.25rem',
                            borderRadius: '50%', background: 'var(--primary)', color: '#fff', fontSize: '0.6rem',
                            fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>3</span>
                    </button>
                    <Link to="/buyer-dashboard" style={{ textDecoration: 'none' }}>
                        <button style={{
                            width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                            border: 'none', background: 'rgba(194,115,81,0.07)', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151'
                        }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>person</span>
                        </button>
                    </Link>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
      `}</style>
        </header>
    )
}
