import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function BuyerDashboardPage() {
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f8f7f6' }}>
            {/* Side Nav for Buyer */}
            <aside style={{ width: '280px', background: '#fff', borderRight: '1px solid #e2e8f0', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '2rem' }}>filter_vintage</span>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary)' }}>Lokale</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { icon: 'account_circle', label: 'My Profile', active: true },
                        { icon: 'shopping_bag', label: 'Orders & Returns' },
                        { icon: 'favorite', label: 'Wishlist' },
                        { icon: 'location_on', label: 'Saved Addresses' },
                        { icon: 'credit_card', label: 'Payment Methods' },
                        { icon: 'notifications', label: 'Notifications' },
                    ].map((item, i) => (
                        <button key={i} style={{
                            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.75rem',
                            background: item.active ? 'rgba(194,115,81,0.1)' : 'transparent',
                            color: item.active ? 'var(--primary)' : '#64748b',
                            border: 'none', cursor: 'pointer', textAlign: 'left', fontWeight: item.active ? 800 : 500,
                        }}>
                            <span className="material-symbols-outlined">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <button style={{
                    display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.75rem',
                    color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 700
                }}>
                    <span className="material-symbols-outlined">logout</span>
                    Logout
                </button>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '3rem' }}>
                <header style={{ marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}>Hello, Vikram!</h1>
                    <p style={{ color: '#64748b' }}>Manage your orders, wishlist and account settings here.</p>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                    {/* Recent Order Card */}
                    <div style={{ background: '#fff', borderRadius: '1.25rem', padding: '2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Recent Order</h3>
                            <span style={{ color: '#16a34a', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', background: '#f0fdf4', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>In Transit</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIT-a2c8i9ZIAs8LMsNXhTP1KonEqg8Yqeglwl-8lPGGG2I6nuPFSKZCBjxRbPjzC_ZqsDdAWZVmVsGlIett4EulcvKZzNH1ImnYv8l-KI1OD8_agFuSeMpDoTax6jK5JerTc9fZkKDjWCTD8tXvliX7gnKDE2yEg4RBPwDu670GcXPqr3Rek4BoUKBRhBEMt9plUl2Nxd6S-Jb93QFvOgAOBpJAJzIOgEdzs-8bLbVxGXfzPaxl5YG9LL0MrVe52ColvLItUcSw" style={{ width: '4rem', height: '4rem', borderRadius: '0.5rem', objectFit: 'cover' }} />
                            <div>
                                <p style={{ fontWeight: 800 }}>Hand-thrown Terracotta Vase</p>
                                <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Order #LOK-8941 • ₹4,200</p>
                            </div>
                        </div>
                        <button style={{ width: '100%', padding: '0.875rem', borderRadius: '9999px', background: 'var(--primary)', color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Track Order</button>
                    </div>

                    {/* Stats Summary */}
                    <div style={{ background: 'var(--bg-dark)', borderRadius: '1.25rem', padding: '2rem', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Member Points</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: 'var(--primary)' }}>stars</span>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 900 }}>1,250</h3>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>You need 250 more points for your next 20% discount coupon.</p>
                    </div>
                </div>

                {/* Saved Items */}
                <section>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 900 }}>Your Wishlist</h2>
                        <button style={{ color: 'var(--primary)', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>View All →</button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '2rem' }}>
                        {[
                            { name: 'Indigo Silk Scarf', price: '₹2,850', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCabywLDy9X0oK20rtR1UY8ch9tgUn_o9iWI28kAYgXejyOD4_UpiTZpRjrENn4i8_c_q8WTQX8xUIghMdgth2Q9yqnThBv3VJbWOceGUylPsczDK7Rz0bFGIFOUDmdiSkz6ZgR4ZMBhAytl_WI9OuVPz53uMB3qlSU6z0ZW7GD0FPFwdJJw25xDbvIPvIsSCg0lM0e7bqe9VhrHwWFPv6QJVhP8GFEzlx2MtTigSDoJKi92KzUu7Q722T5q9RlFcZkrCvTluDySQ' },
                            { name: 'Hammered Brass Bowl', price: '₹6,400', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX7nhOWRowsZ7ldQfML_YWvpiu1H2Dz8ho4DsPwr1eGifClIo_-1oUbpF0XeYEmftChyHaLtLCRhGteeAzjInwprnNNqby2lvsXvzXQTh_crQesIoQ67F8hTMKjBbEuYklfDCUIAyvJEWlr_HgbCoRi5FP-NcJ03VYwRr9KgIOlDe-m8arKc42-FZIq_zVOnlLVOkJ-NQ3qpFuAzybbbxO_QYds6N07sJNyCJCPxxCAe2K2EsNxEt6ykX374XEFCwj-krHosmiSw' },
                        ].map((item, i) => (
                            <div key={i} style={{ cursor: 'pointer' }} onClick={() => navigate('/product')}>
                                <div style={{ aspectRatio: '1', borderRadius: '1rem', overflow: 'hidden', background: '#eee', marginBottom: '0.75rem' }}>
                                    <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <p style={{ fontWeight: 800, fontSize: '0.875rem' }}>{item.name}</p>
                                <p style={{ color: 'var(--primary)', fontWeight: 800 }}>{item.price}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
