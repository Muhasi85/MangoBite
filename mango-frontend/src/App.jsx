import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Cursor from './components/effects/Cursor'
import LightModeAtmosphere from './components/effects/LightModeAtmosphere'
import Home from './pages/shop/Home'
import Category from './pages/shop/Category'
import Product from './pages/shop/Product'
import Cart from './pages/shop/Cart'
import Checkout from './pages/shop/Checkout'
import Login from './pages/auth/Login'
import LoginBuyer from './pages/auth/LoginBuyer'
import LoginSeller from './pages/auth/LoginSeller'
import SignupBuyer from './pages/auth/SignupBuyer'
import SignupSeller from './pages/auth/SignupSeller'
import ForgotPassword from './pages/auth/ForgotPassword'
import UserDashboard from './pages/dashboard/UserDashboard'
import SellerDashboard from './pages/dashboard/SellerDashboard'
import Contact from './pages/shop/Contact'
import AgencyPage from './pages/agency/AgencyPage'
import AgencyDetail from './pages/agency/AgencyDetail'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <LightModeAtmosphere />
      <Cursor />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/buyer" element={<LoginBuyer />} />
        <Route path="/login/seller" element={<LoginSeller />} />
        <Route path="/signup/buyer" element={<SignupBuyer />} />
        <Route path="/signup/seller" element={<SignupSeller />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard/*" element={<UserDashboard />} />
        <Route path="/seller/dashboard/*" element={<SellerDashboard />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/agency/:slug/about" element={<AgencyDetail />} />
        <Route path="/agency/:slug" element={<AgencyPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
