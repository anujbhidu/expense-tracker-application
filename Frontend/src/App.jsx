import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import Home from './pages/home.jsx'
import Dashboard from './pages/dashboard.jsx'
import NotFound from './pages/notfound.jsx'
import UserLogin from './components/userLogin.jsx'
import UserRegister from './components/userRegister.jsx'
import UserProfile from './components/userProfile.jsx'
import { useState } from 'react'
import './App.css' 

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<UserRegister />} />
          <Route path="/login" element={<UserLogin setUser={setUser} />} />
          <Route path="/profile" element={<UserProfile user={user} setUser={setUser}/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
