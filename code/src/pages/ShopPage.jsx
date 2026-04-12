import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const products = [
    { name: 'Hand-thrown Terracotta Vase', artisan: 'Arjun Singh • Jaipur', price: '₹4,200', rating: '4.9', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIT-a2c8i9ZIAs8LMsNXhTP1KonEqg8Yqeglwl-8lPGGG2I6nuPFSKZCBjxRbPjzC_ZqsDdAWZVmVsGlIett4EulcvKZzNH1ImnYv8l-KI1OD8_agFuSeMpDoTax6jK5JerTc9fZkKDjWCTD8tXvliX7gnKDE2yEg4RBPwDu670GcXPqr3Rek4BoUKBRhBEMt9plUl2Nxd6S-Jb93QFvOgAOBpJAJzIOgEdzs-8bLbVxGXfzPaxl5YG9LL0MrVe52ColvLItUcSw' },
    { name: 'Indigo Motif Linen Cushion', artisan: 'Fatima Khan • Lucknow', price: '₹2,850', rating: '4.8', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCabywLDy9X0oK20rtR1UY8ch9tgUn_o9iWI28kAYgXejyOD4_UpiTZpRjrENn4i8_c_q8WTQX8xUIghMdgth2Q9yqnThBv3VJbWOceGUylPsczDK7Rz0bFGIFOUDmdiSkz6ZgR4ZMBhAytl_WI9OuVPz53uMB3qlSU6z0ZW7GD0FPFwdJJw25xDbvIPvIsSCg0lM0e7bqe9VhrHwWFPv6QJVhP8GFEzlx2MtTigSDoJKi92KzUu7Q722T5q9RlFcZkrCvTluDySQ' },
    { name: 'Hammered Brass Serving Bowl', artisan: 'P. Ramakrishnan • Thanjavur', price: '₹6,400', rating: '5.0', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX7nhOWRowsZ7ldQfML_YWvpiu1H2Dz8ho4DsPwr1eGifClIo_-1oUbpF0XeYEmftChyHaLtLCRhGteeAzjInwprnNNqby2lvsXvzXQTh_crQesIoQ67F8hTMKjBbEuYklfDCUIAyvJEWlr_HgbCoRi5FP-NcJ03VYwRr9KgIOlDe-m8arKc42-FZIq_zVOnlLVOkJ-NQ3qpFuAzybbbxO_QYds6N07sJNyCJCPxxCAe2K2EsNxEt6ykX374XEFCwj-krHosmiSw' },
    { name: 'Hand-braided Jute Runner', artisan: 'Savitri Devi • Bihar', price: '₹3,900', rating: '4.7', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGREO-BhQhEDQo5QFAUSsin62yujmCpFLfqSpLtfIOoHuMXJUWCLm-uZec83DjPgPsAnDR_UzlvIUD-TTfKncnSPQOR68KuKEtL9X4zsgA6XyUuCwm_7l5ESoBazpzI73Ek71Ivs5BaY9uK3Y9BaIndMeOHozePVKMhSdyXpBe1nDzhpEjSkSMIg6gkE5cWDwq97sSE6kBw-tBbxPJ9jpJpgxxos0SGyISEFpoaq5yI_3S5DS04J4M9LJrrgqvzUvLoBcFdRMGfQ' },
    { name: 'Reclaimed Teak Wood Stool', artisan: 'Vikram Rao • Mysore', price: '₹12,200', rating: '4.9', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6zCLezF7swGrA4UTH6hpfxcj1b6rymlCsSsEKg7bGyyq7P8e02TglRAE1Xn0TkS4gJsawSe4twF_lbMJPoiNo1E6STs2NDan8qL-7-Ukht_8RHED7zh_DSXgu5zk4FJGNhkcZEz07dbNa2BnG4YSAv36uA2rwQlOZX6UhB7tVyeLVK6b4eoXqJq0f-whxZc5hmri-ZNuMn857UOTKwSX-uMIkfoAkh2_LCLu2sA7R4NqtA3gg0JbUfbUJzNSSFLpeaotMYYQCXw' },
    { name: 'Pashmina Silk Embroidered Throw', artisan: 'Zahra Mir • Srinagar', price: '₹18,500', rating: '5.0', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBodS2kbsHJ31dv8amid9Zcmh76vJ4AM3kDk6HRUrdeCzOa16ox9PeVChpOPU4nrR90kt8Zepv9SXJzSALXzm5W8OKtokuGLrCspra_MLpPSFwhqq9N2omDT7O2gSwlszankhomVcoLwEeuhiC09nF9Zm13q5_obyvAagJJ-Zu854ZYehCzvzjsPoTtPfN6UId5bWTkNxzln4GToahl-iST6zLnfdNCv1MglkG_t01Ky8X6T1jGbfR1fwSUr92MD-fTj48dwF6gEw' },
]

export default function ShopPage() {
    const navigate = useNavigate()
    const [wishlist, setWishlist] = useState([])

    const toggleWishlist = (name) => {
        setWishlist(prev => prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name])
    }

    return (
        <div style={{ background: 'var(--bg-light)', minHeight: '100vh' }}>
            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '1.5rem 1.5rem 0', fontSize: '0.875rem', color: '#94a3b8' }}>
                <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Home</span>
                <span style={{ margin: '0 0.5rem' }}>/</span>
                <span style={{ color: '#1e293b', fontWeight: 500 }}>Shop All Products</span>
            </div>

            <main style={{ maxWidth: '80rem', margin: '0 auto', padding: '3rem 1.5rem', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                <aside style={{ width: '256px', flexShrink: 0 }}>
                    <div style={{ position: 'sticky', top: '6rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>Categories</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {['All Collections', 'Hand-thrown Pottery', 'Handloom Silk', 'Teak Woodwork'].map((cat, i) => (
                                    <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                                        <input type="checkbox" defaultChecked={i === 0} style={{ accentColor: 'var(--primary)', width: '1rem', height: '1rem' }} />
                                        <span>{cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>Price Range</h3>
                            <input type="range" style={{ width: '100%', accentColor: 'var(--primary)' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.75rem', color: '#64748b' }}>
                                <span>₹500</span><span>₹50,000+</span>
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>Region</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {['Rajasthan', 'Kashmir', 'Tamil Nadu'].map(r => (
                                    <label key={r} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                                        <input type="radio" name="region" style={{ accentColor: 'var(--primary)' }} />
                                        <span>{r}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>Material</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {['Clay', 'Brass', 'Linen', 'Jute'].map(m => (
                                    <button key={m} style={{ padding: '0.4rem 1rem', borderRadius: '9999px', border: '1px solid rgba(194,115,81,0.2)', fontSize: '0.75rem', fontWeight: 500, cursor: 'pointer', background: 'transparent' }}>{m}</button>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                <div style={{ flex: 1, minWidth: '300px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(194,115,81,0.1)' }}>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Artisan Creations</h1>
                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Showing 48 curated pieces</p>
                        </div>
                        <select style={{ border: 'none', fontSize: '0.875rem', fontWeight: 500, background: 'transparent', cursor: 'pointer', outline: 'none' }}>
                            <option>Sort by: Newest First</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Most Popular</option>
                        </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '2rem 2.5rem' }}>
                        {products.map((p, i) => (
                            <div key={i} style={{ cursor: 'pointer' }} onClick={() => navigate('/product')}>
                                <div style={{ position: 'relative', aspectRatio: '4/3', borderRadius: '1rem', overflow: 'hidden', background: 'rgba(194,115,81,0.07)', marginBottom: '1rem' }}>
                                    <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    <button
                                        onClick={e => { e.stopPropagation(); toggleWishlist(p.name) }}
                                        style={{
                                            position: 'absolute', top: '1rem', right: '1rem',
                                            width: '2.5rem', height: '2.5rem', borderRadius: '50%',
                                            border: 'none', background: 'rgba(255,255,255,0.9)', cursor: 'pointer',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: wishlist.includes(p.name) ? 'var(--primary)' : '#374151'
                                        }}
                                    >
                                        <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>
                                            {wishlist.includes(p.name) ? 'favorite' : 'favorite_border'}
                                        </span>
                                    </button>
                                </div>
                                <div style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(194,115,81,0.7)', marginBottom: '0.25rem' }}>{p.artisan}</div>
                                <h3 style={{ fontWeight: 500, fontSize: '1rem', lineHeight: 1.3, marginBottom: '0.5rem' }}>{p.name}</h3>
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

                    <div style={{ marginTop: '5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.75rem' }}>
                        {['‹', '1', '2', '3', '...', '12', '›'].map((p, i) => (
                            <button key={i} style={{
                                width: '3rem', height: '3rem', borderRadius: '50%', border: i === 1 ? 'none' : '1px solid rgba(194,115,81,0.2)',
                                background: i === 1 ? 'var(--primary)' : 'transparent',
                                color: i === 1 ? '#fff' : 'inherit', fontWeight: i === 1 ? 700 : 400, cursor: 'pointer', fontSize: '0.875rem'
                            }}>{p}</button>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
