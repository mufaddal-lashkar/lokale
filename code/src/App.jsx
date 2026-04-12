import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import CheckoutPage from './pages/CheckoutPage'
import ArtisanProfilePage from './pages/ArtisanProfilePage'
import SellerDashboardPage from './pages/SellerDashboardPage'
import BuyerDashboardPage from './pages/BuyerDashboardPage'
import ListCreationPage from './pages/ListCreationPage'

function App() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Routes>
                {/* Dashboard pages use their own layout with no shared header/footer */}
                <Route path="/seller-dashboard" element={<SellerDashboardPage />} />
                <Route path="/buyer-dashboard" element={<BuyerDashboardPage />} />
                {/* All other pages use shared Navbar + Footer */}
                <Route path="/*" element={
                    <>
                        <Navbar />
                        <main style={{ flex: 1 }}>
                            <Routes>
                                <Route path="/" element={<HomePage />} />
                                <Route path="/shop" element={<ShopPage />} />
                                <Route path="/product/:id" element={<ProductPage />} />
                                <Route path="/product" element={<ProductPage />} />
                                <Route path="/checkout" element={<CheckoutPage />} />
                                <Route path="/artisan/:id" element={<ArtisanProfilePage />} />
                                <Route path="/artisan" element={<ArtisanProfilePage />} />
                                <Route path="/list-creation" element={<ListCreationPage />} />
                            </Routes>
                        </main>
                        <Footer />
                    </>
                } />
            </Routes>
        </div>
    )
}

export default App
