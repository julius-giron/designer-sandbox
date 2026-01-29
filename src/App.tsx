import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { Home } from './views/Home/Home'
import { Login } from './views/Login/Login'
import { BrandProfiles } from './views/BrandProfiles/BrandProfiles'

function Navigation() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/90 backdrop-blur-lg border border-slate-200 rounded-full shadow-lg px-4 py-2 flex items-center gap-2">
        <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider px-2">
          Pages:
        </span>
        <Link
          to="/"
          className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:text-[#0077B6] hover:bg-slate-50 rounded-full transition-colors"
        >
          Home
        </Link>
        <Link
          to="/login"
          className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:text-[#0077B6] hover:bg-slate-50 rounded-full transition-colors"
        >
          Login
        </Link>
        <Link
          to="/brand-profiles"
          className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:text-[#0077B6] hover:bg-slate-50 rounded-full transition-colors"
        >
          Brand Profiles
        </Link>
      </div>
    </div>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-[32px] font-light text-slate-900 mb-2">{title}</h1>
        <p className="text-slate-500">This page is a placeholder for design preview</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/brand-profiles" element={<BrandProfiles />} />
        <Route path="/brand-profiles/new" element={<PlaceholderPage title="New Brand Profile" />} />
        <Route path="/personas" element={<PlaceholderPage title="Personas" />} />
        <Route path="/explore" element={<PlaceholderPage title="Explore Moments" />} />
        <Route path="/smartlists" element={<PlaceholderPage title="Smart Lists" />} />
        <Route path="/monitor" element={<PlaceholderPage title="Monitor" />} />
        <Route path="/measure" element={<PlaceholderPage title="Measure" />} />
        <Route path="/signup" element={<PlaceholderPage title="Sign Up" />} />
        <Route path="/reset-password" element={<PlaceholderPage title="Reset Password" />} />
      </Routes>
      <Navigation />
    </BrowserRouter>
  )
}
