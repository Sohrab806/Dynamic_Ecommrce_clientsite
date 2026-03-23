import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import AdminLayout from './Layout/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Services from './pages/Services'
import UserDashboardLayout from './Layout/UserDashboardLayout'
import Overview from './pages/user/Overview'
import Profile from './pages/user/Profile'
import Orders from './pages/user/Orders'
import Wishlist from './pages/user/Wishlist'
import Addresses from './pages/user/Addresses'
import Settings from './pages/user/Settings'
import UserContext from './component/UserContext'
import ProtectedRoute from './component/ProtectedRoute'
import ProductEntry from './pages/user/ProductEntry'
import ProductCategoryEntry from './pages/admin/ProductCategoryEntry'
import ShopProductShow from './pages/user/ShopProductShow'
import Vendoreditpage from './pages/user/settingPages/Vendoreditpage'
import Shoprequest from './pages/admin/Shoprequest'
import CartProvider from './pages/Cart/Cartcontext'



function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <Router>
        <UserContext>
          <CartProvider>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Auth />} />
          <Route path="/services" element={<Services />} />
          <Route path="/shop/:shopId" element={<ShopProductShow />} />

          {/* User Dashboard Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboardLayout /></ProtectedRoute>}>
            <Route index element={<Overview />} />
            <Route path="overview" element={<Overview />} />
            <Route path="profile" element={<Profile />} />
            <Route path="orders" element={<Orders />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="vendor-edit" element={<ProtectedRoute role="vendor" ><Vendoreditpage /></ProtectedRoute>} />
            <Route path="settings" element={<Settings />} />
            <Route path="productEntry" element={<ProtectedRoute role="vendor" ><ProductEntry /></ProtectedRoute>} />
            
            
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="shop-request" element={<Shoprequest />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="category" element={<ProductCategoryEntry />} />
          </Route>
        </Routes>
          </CartProvider>
         </UserContext>
      </Router>
    </>
  )
}

export default App
