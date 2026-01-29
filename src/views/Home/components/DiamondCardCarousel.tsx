import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../../utils/cn'

interface CardData {
  id: string
  title: string
  image: string
  href: string
}

interface DiamondCardCarouselProps {
  cards: CardData[]
  className?: string
  darkMode?: boolean
}

function CornerAccent({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const positionClasses = {
    tl: 'top-2 left-2 border-t border-l',
    tr: 'top-2 right-2 border-t border-r',
    bl: 'bottom-2 left-2 border-b border-l',
    br: 'bottom-2 right-2 border-b border-r',
  }

  return (
    <div
      className={cn(
        'absolute w-4 h-4 transition-all duration-300 opacity-0',
        'border-[#0077B6]/50 group-hover:border-[#0077B6]/90',
        'group-hover:opacity-100 animate-corner-glow',
        positionClasses[position]
      )}
    />
  )
}

export function DiamondCardCarousel({ cards, className, darkMode = false }: DiamondCardCarouselProps) {
  const visibleCards = cards.slice(0, 4)

  return (
    <div className={cn(
      'grid grid-cols-2 gap-4',
      'h-full min-h-[420px] lg:min-h-[500px]',
      className
    )}>
      {visibleCards.map((card) => (
        <Link
          key={card.id}
          to={card.href}
          className={cn(
            'group relative rounded-2xl overflow-hidden cursor-pointer',
            'transition-all duration-300 ease-out',
            'hover:-translate-y-1',
            darkMode
              ? 'border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_24px_rgba(0,119,182,0.3)] hover:border-[#0077B6]/50'
              : 'border border-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_24px_rgba(0,119,182,0.3)] hover:border-[#0077B6]/50'
          )}
        >
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className={cn(
            'absolute inset-0',
            darkMode
              ? 'bg-gradient-to-t from-black/80 via-black/40 to-black/10'
              : 'bg-gradient-to-t from-black/70 via-black/20 to-transparent'
          )} />

          {darkMode && (
            <>
              <CornerAccent position="tl" />
              <CornerAccent position="tr" />
              <CornerAccent position="bl" />
              <CornerAccent position="br" />
            </>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2">
              <p className={cn(
                'text-white text-[17px] lg:text-[18px] font-semibold leading-tight tracking-tight',
                darkMode ? 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]' : 'drop-shadow-sm'
              )}>
                {card.title}
              </p>
              <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
