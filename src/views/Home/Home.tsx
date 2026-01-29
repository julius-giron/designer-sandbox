import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { cn } from '../../utils/cn'
import { BrandLogo } from '../../components/BrandLogo'
import { AISearchBar } from './components/AISearchBar'
import { DiamondCardCarousel } from './components/DiamondCardCarousel'
import { FeatureCard } from './components/FeatureCard'
import { FloatingShapes } from './components/FloatingShapes'

interface CardData {
  id: string
  title: string
  image: string
  href: string
}

const actionCards: CardData[] = [
  {
    id: 'brand-mentality',
    title: 'Set Your Brand Mentality',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&q=90',
    href: '/brand-profiles',
  },
  {
    id: 'target-audience',
    title: 'Find Your Target Audience',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=90',
    href: '/personas',
  },
  {
    id: 'explore-moments',
    title: 'Explore Cultural Moments',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop&q=90',
    href: '/explore',
  },
  {
    id: 'trends-signals',
    title: 'Turn Trends Into Signals',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&q=90',
    href: '/smartlists',
  },
]

const navTabs = [
  { label: 'Identify', href: '/brand-profiles' },
  { label: 'Discover', href: '/explore' },
  { label: 'Activate', href: '/smartlists' },
  { label: 'Monitor', href: '/monitor' },
  { label: 'Measure', href: '/measure' },
]

export function Home() {
  const navigate = useNavigate()

  const handleSearch = (query: string) => {
    console.log('Search:', query)
    navigate('/explore')
  }

  return (
    <div className="min-h-screen dark-gradient-bg noise-dark relative">
      <header className="glass-nav-dark sticky top-0 z-40">
        <div className="w-full px-10 lg:px-20 xl:px-28">
          <div className="relative flex items-center justify-between h-18">
            <div className="flex-shrink-0 logo-brand-glow flex items-center gap-2">
              <BrandLogo className="h-6 w-auto text-[#0077B6]" />
              <span className="text-white font-medium text-[15px]">Brand Mentality</span>
            </div>

            <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
              {navTabs.map((tab) => (
                <Link
                  key={tab.label}
                  to={tab.href}
                  className="nav-link-underline text-[14px] font-medium text-slate-300 hover:text-white transition-colors duration-150"
                >
                  {tab.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-medium transition-all duration-150 bg-slate-800 text-slate-300 avatar-ring-glow">
                JD
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="w-full px-10 lg:px-20 xl:px-28 py-6 lg:py-8 relative z-10">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 mb-8 lg:mb-10 items-stretch">
          <div className="relative overflow-hidden rounded-2xl p-10 lg:p-12 flex flex-col justify-center min-h-[420px] lg:min-h-[500px] dark-hero-gradient animate-gradient-shift">
            <FloatingShapes />
            <div className="absolute inset-0 grid-pattern pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2.5 mb-6 text-[14px] font-semibold uppercase tracking-[1.5px]">
                <Sparkles className="w-5 h-5 text-[#00AEFF] ask-eve-glow" />
                <span className="text-[#00AEFF] ask-eve-glow">Ask</span>
                <span className="text-[#00AEFF] ask-eve-glow">Eve</span>
              </div>
              <h1 className="text-[34px] lg:text-[46px] font-bold text-white leading-[1.1] tracking-tight mb-5">
                Discover cultural insights that drive brand decisions
              </h1>
              <p className="text-[16px] lg:text-[18px] text-white/70 leading-relaxed mb-10">
                Ask anything about trends, moments, or brand strategy. Eve helps you navigate cultural intelligence.
              </p>
              <div className="w-full">
                <AISearchBar
                  placeholder="What do you want to learn about?"
                  onSubmit={handleSearch}
                  darkMode
                />
              </div>
            </div>
          </div>

          <DiamondCardCarousel cards={actionCards} darkMode />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard
            label="Audience Intelligence"
            title="Build detailed personas"
            description="Create AI-powered audience personas based on real behavioral data. Understand who engages with your content."
            image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop&q=90"
            onClick={() => navigate('/personas')}
            darkMode
          />
          <FeatureCard
            label="Activation"
            title="Create smart lists"
            description="Build targeted lists for campaigns using cultural signals. Activate moments that align with your brand."
            image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=90"
            onClick={() => navigate('/smartlists')}
            darkMode
          />
        </section>
      </div>
    </div>
  )
}
