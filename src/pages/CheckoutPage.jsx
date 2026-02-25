import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CheckoutPage() {
    const navigate = useNavigate();

    return (
        <div style={{ background: 'var(--bg-light)', minHeight: '100vh', paddingBottom: '6rem' }}>
            <main style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2.5rem 1.5rem' }}>
                {/* Progress Stepper */}
                <div style={{ marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: 900, letterSpacing: '-0.025em' }}>Secure Checkout</h1>
                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Step 1 of 3</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ flex: 1, height: '0.5rem', borderRadius: '9999px', background: 'var(--primary)' }}></div>
                        <div style={{ flex: 1, height: '0.5rem', borderRadius: '9999px', background: 'rgba(194,115,81,0.2)' }}></div>
                        <div style={{ flex: 1, height: '0.5rem', borderRadius: '9999px', background: 'rgba(194,115,81,0.2)' }}></div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b' }}>
                        <span style={{ color: 'var(--primary)' }}>Delivery Address</span>
                        <span>Payment Method</span>
                        <span>Confirmation</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
                    {/* Left Column: Form */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <section>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>location_on</span>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Shipping Information</h2>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>Full Name</label>
                                    <input type="text" placeholder="e.g. Aditi Sharma" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(194,115,81,0.2)', outline: 'none' }} />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>Phone Number</label>
                                    <input type="tel" placeholder="+91 98765 43210" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(194,115,81,0.2)', outline: 'none' }} />
                                </div>
                                <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>Street Address</label>
                                    <input type="text" placeholder="House No, Apartment name, Area" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(194,115,81,0.2)', outline: 'none' }} />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>PIN Code</label>
                                    <input type="text" placeholder="400001" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(194,115,81,0.2)', outline: 'none' }} />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>City</label>
                                    <input type="text" placeholder="Mumbai" style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(194,115,81,0.2)', outline: 'none' }} />
                                </div>
                            </div>
                        </section>

                        <section>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>account_balance_wallet</span>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Payment Method</h2>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', padding: '1.25rem', borderRadius: '0.75rem', border: '2px solid var(--primary)', background: 'rgba(194,115,81,0.05)', cursor: 'pointer' }}>
                                    <input type="radio" name="payment" defaultChecked style={{ accentColor: 'var(--primary)' }} />
                                    <div style={{ marginLeft: '1rem', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ fontWeight: 700 }}>UPI (PhonePe, Google Pay, BHIM)</p>
                                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Pay securely with your UPI ID</p>
                                        </div>
                                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1.875rem' }}>qr_code_2</span>
                                    </div>
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid rgba(194,115,81,0.1)', background: '#fff', cursor: 'pointer' }}>
                                    <input type="radio" name="payment" style={{ accentColor: 'var(--primary)' }} />
                                    <div style={{ marginLeft: '1rem', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <p style={{ fontWeight: 700 }}>Credit / Debit Cards</p>
                                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Visa, Mastercard, RuPay supported</p>
                                        </div>
                                        <span className="material-symbols-outlined" style={{ color: '#94a3b8', fontSize: '1.875rem' }}>credit_card</span>
                                    </div>
                                </label>
                            </div>
                        </section>

                        <button style={{
                            width: 'fit-content', padding: '1rem 3rem', background: 'var(--primary)', color: '#fff',
                            fontWeight: 700, borderRadius: '9999px', border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 8px 16px rgba(194,115,81,0.2)'
                        }}>
                            Proceed to Payment
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>

                    {/* Right Column: Summary */}
                    <div style={{ width: '100%', maxWidth: '400px' }}>
                        <div style={{ background: '#fff', borderRadius: '1rem', border: '1px solid rgba(194,115,81,0.1)', padding: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', position: 'sticky', top: '8rem' }}>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1.5rem' }}>Order Summary</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9fQgSMR3cKXHtnc8VrXQgFqlx8nDZUOBpqYp2c4vnQ1di6OxRWAXF0tBShca9wZAOdu_A5mbTbxMUy7HC4gKajQaAIOb_EVXsdcQc7bBlKNNMjjcf2w7BUS_dtw_cdjTmxLmkakffde8I5TNTbOlMfoU0nANac4j5qLiMf0JnZ-Y1I23Ns12n5m45m5feDjbaCV3t_5UG6huR5DVRJ56Sq0gk29hsOl4XB3k4mCxydIFKLxscQPPKxKYYubBevkhwot1ezN5jLA" style={{ width: '5rem', height: '5rem', borderRadius: '0.5rem', objectFit: 'cover' }} />
                                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                        <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>Hand-painted Blue Pottery Vase</p>
                                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Artisan: Jaipur Crafts Co.</p>
                                        <p style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '0.25rem' }}>₹3,450</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk07FNaZdMfEsVKJ5paseRciWcDblttOd8G7NpdG9H1PsvomeHOXYkVn32Bvw-nWBENs_wAYqzg8l92TnaZbWmE9D_ivI7x4m0GJqLnh92gLIHjSECTftYaWkmeXabpUeRn0uQEPwuA7C_9BrUrsub9hWycHxCyqt72NfEETVeofbwoNUSfquamzQWtjfPJ2OudUxxk8qLg_h0DXrueNM2sZsQAr3fvLCPSO5kFaj5tGJn-1icGuLMNaLnW1bg6hra53gvx7kaWg" style={{ width: '5rem', height: '5rem', borderRadius: '0.5rem', objectFit: 'cover' }} />
                                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                        <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>Organic Cotton Throw</p>
                                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Artisan: Weaver's Hut</p>
                                        <p style={{ fontWeight: 700, color: 'var(--primary)', marginTop: '0.25rem' }}>₹1,890</p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ borderTop: '1px dashed rgba(194,115,81,0.2)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span style={{ color: '#64748b' }}>Subtotal</span>
                                    <span style={{ fontWeight: 500 }}>₹5,340</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                                    <span style={{ color: '#64748b' }}>Shipping</span>
                                    <span style={{ color: '#16a34a', fontWeight: 600 }}>Free</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.125rem', fontWeight: 800, marginTop: '1rem' }}>
                                    <span>Total Amount</span>
                                    <span style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>₹5,340</span>
                                </div>
                            </div>

                            <div style={{ marginTop: '2rem', padding: '1rem', borderRadius: '0.75rem', background: 'rgba(194,115,81,0.05)', display: 'flex', gap: '0.75rem' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '1.25rem' }}>verified_user</span>
                                <div>
                                    <p style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--primary)' }}>Secure Payment</p>
                                    <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.25rem' }}>Your data is encrypted. We support fair trade practices.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
