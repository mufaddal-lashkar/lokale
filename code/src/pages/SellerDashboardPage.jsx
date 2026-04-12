import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function SellerDashboardPage() {
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#fcfcfb' }}>
            {/* Persistent Sidebar */}
            <aside style={{ width: '280px', height: '100vh', position: 'sticky', top: 0, background: 'var(--bg-dark)', color: '#fff', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '2rem' }}>filter_vintage</span>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.025em' }}>Lokale</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { icon: 'dashboard', label: 'Overview', active: true },
                        { icon: 'inventory_2', label: 'Manage Products' },
                        { icon: 'shopping_bag', label: 'Recent Orders', count: 12 },
                        { icon: 'payments', label: 'Earnings' },
                        { icon: 'reviews', label: 'Customer Reviews' },
                        { icon: 'settings', label: 'Store Settings' },
                    ].map((item, i) => (
                        <button key={i} style={{
                            display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.75rem',
                            background: item.active ? 'rgba(194,115,81,0.15)' : 'transparent',
                            color: item.active ? 'var(--primary)' : '#94a3b8',
                            border: 'none', cursor: 'pointer', textAlign: 'left', fontWeight: item.active ? 800 : 500,
                            transition: 'all 0.2s'
                        }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                            <span style={{ flex: 1 }}>{item.label}</span>
                            {item.count && <span style={{ background: 'var(--primary)', color: '#fff', fontSize: '0.625rem', padding: '0.2rem 0.5rem', borderRadius: '9999px' }}>{item.count}</span>}
                        </button>
                    ))}
                </nav>

                <div style={{ paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '0.75rem' }}>
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdUaVVV1eDrENqPqtp4f-6TnynQrfgMuN1YKf8Za8BJ5BEUD4h_OzFzK2o3ueSXQtzCtLufYhe2dZG4akQsKDGgZRVYhrEQP-ZOaWZcrlXyAY-v5LIFRjTiNd3LNf6Yp-I-GcTD3k-vgDi14vV2n_qBYfE91m-3Knvi_ZNxb9723HzUKrWhVLrSQjCqyX00t7IMz9HvSvikd_98G9ituT3ZxbDHaJ45BhtWknu3DfLHX7twvmSH6S5IWQU-CddPdoJVnjx-xeflg" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%' }} />
                        <div>
                            <p style={{ fontWeight: 800, fontSize: '0.875rem' }}>Ananya's Studio</p>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Pro Seller</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main style={{ flex: 1, padding: '2.5rem 3rem' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.875rem', fontWeight: 900 }}>Welcome back, Ananya!</h2>
                        <p style={{ color: '#64748b', fontSize: '1rem' }}>Your store had an 18% increase in traffic today.</p>
                    </div>
                    <button onClick={() => navigate('/list-creation')} style={{
                        background: 'var(--primary)', color: '#fff', fontWeight: 800, padding: '1rem 2rem', borderRadius: '9999px',
                        border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 8px 16px rgba(194,115,81,0.2)'
                    }}>
                        <span className="material-symbols-outlined">add</span>
                        List a New Creation
                    </button>
                </header>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    {[
                        { label: 'Total Sales', value: '₹1,24,650', trend: '+12.4%', icon: 'payments', color: '#16a34a' },
                        { label: 'Active Listings', value: '48', trend: '+4 new', icon: 'inventory_2', color: '#3b82f6' },
                        { label: 'Average Rating', value: '4.95', trend: 'Top 1%', icon: 'star', color: '#fbbf24' },
                    ].map((stat, i) => (
                        <div key={i} style={{ background: '#fff', padding: '2rem', borderRadius: '1.25rem', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.1em' }}>{stat.label}</span>
                                <span className="material-symbols-outlined" style={{ color: stat.color }}>{stat.icon}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
                                <h3 style={{ fontSize: '2.25rem', fontWeight: 900, lineHeight: 1 }}>{stat.value}</h3>
                                <span style={{ fontSize: '0.875rem', fontWeight: 800, color: '#16a34a' }}>{stat.trend}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Table Area (Recent Orders) */}
                <div style={{ background: '#fff', borderRadius: '1.25rem', border: '1px solid #f1f5f9', padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 900 }}>Recent Orders</h3>
                        <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 800, cursor: 'pointer', fontSize: '0.875rem' }}>View All Orders →</button>
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid #f1f5f9' }}>
                                {['Order ID', 'Product', 'Date', 'Amount', 'Status'].map(h => (
                                    <th key={h} style={{ padding: '1rem', fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { id: '#LOK-8942', product: 'Blue Pottery Vase', date: '20 Oct 2023', amount: '₹3,450', status: 'Delivered', color: '#16a34a' },
                                { id: '#LOK-8941', product: 'Hand-block Scarf', date: '20 Oct 2023', amount: '₹2,450', status: 'In Transit', color: '#3b82f6' },
                                { id: '#LOK-8940', product: 'Heritage Cushion', date: '19 Oct 2023', amount: '₹4,200', status: 'Processing', color: '#fbbf24' },
                            ].map((row, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f8fafc' }}>
                                    <td style={{ padding: '1.5rem 1rem', fontWeight: 800, fontSize: '0.875rem' }}>{row.id}</td>
                                    <td style={{ padding: '1.5rem 1rem', fontSize: '0.875rem' }}>{row.product}</td>
                                    <td style={{ padding: '1.5rem 1rem', color: '#64748b', fontSize: '0.875rem' }}>{row.date}</td>
                                    <td style={{ padding: '1.5rem 1rem', fontWeight: 800, fontSize: '0.875rem' }}>{row.amount}</td>
                                    <td style={{ padding: '1.5rem 1rem' }}>
                                        <span style={{ background: `${row.color}10`, color: row.color, padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800 }}>{row.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}
