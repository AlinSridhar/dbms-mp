import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import Dashboard from './Pages/Dashboard/Dashboard'
import Main from './Pages/Main/Main'
import Wishlist from './Pages/Wishlist/Wishlist'
import Sell from './Pages/Sell/Sell'
import MyOrders from './Pages/MyOrders/MyOrders'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/main" element={<Main />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/product/:id" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}

export default App
