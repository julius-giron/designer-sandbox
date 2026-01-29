import React, { useState } from 'react'
import { cn } from '../../../utils/cn'
import { ArrowRight } from 'lucide-react'

interface FeatureCardProps {
  label: string
  title: string
  description: string
  image: string
  onClick?: () => void
  className?: string
  darkMode?: boolean
}

export function FeatureCard({
  label,
  title,
  description,
  image,
  onClick,
  className,
  darkMode = false,
}: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group w-full text-left relative',
        'rounded-2xl overflow-hidden',
        'transition-all duration-300 ease-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#004777] focus-visible:ring-offset-2',
        isHovered && 'translate-y-[-3px]',
        darkMode
          ? 'glass-card-dark border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_32px_rgba(0,71,119,0.2)] hover:border-[#004777]/25 focus-visible:ring-offset-slate-950'
          : 'bg-white border border-[#E5E7EB] shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.10)]',
        className
      )}
    >
      <div className="flex flex-col md:flex-row h-full min-h-[220px]">
        <div className="flex-1 p-8 lg:p-10 flex flex-col">
          <span className={cn(
            'text-[12px] font-bold uppercase tracking-wider mb-3',
            darkMode ? 'text-[#4A9CC7] drop-shadow-[0_0_8px_rgba(0,71,119,0.5)]' : 'text-[#0077B6]'
          )}>
            {label}
          </span>
          <h3 className={cn(
            'text-[24px] lg:text-[28px] font-bold leading-tight mb-3 tracking-tight',
            darkMode ? 'text-slate-100' : 'text-[#111827]'
          )}>
            {title}
          </h3>
          <p className={cn(
            'text-[15px] lg:text-[16px] leading-relaxed flex-1',
            darkMode ? 'text-slate-400' : 'text-[#6B7280]'
          )}>
            {description}
          </p>
          <div
            className={cn(
              'inline-flex items-center gap-2 text-[15px] font-semibold mt-5',
              darkMode ? 'text-[#4A9CC7]' : 'text-[#0077B6]',
              'transition-all duration-200',
              isHovered && 'translate-x-1 gap-3'
            )}
          >
            Learn more
            <ArrowRight className={cn(
              'w-4 h-4 transition-transform duration-200',
              isHovered && 'translate-x-1'
            )} />
          </div>
        </div>

        <div className={cn(
          'md:w-[45%] lg:w-[42%] aspect-[4/3] md:aspect-auto overflow-hidden relative',
          darkMode ? 'bg-slate-800' : 'bg-slate-100'
        )}>
          <img
            src={image}
            alt=""
            className={cn(
              'w-full h-full object-cover',
              darkMode ? 'grayscale-[30%]' : 'grayscale-[20%]',
              'transition-all duration-500',
              isHovered && 'scale-105 grayscale-0'
            )}
          />
          {darkMode && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0077B6]/15 to-transparent opacity-100 transition-opacity duration-300" />
          )}
        </div>
      </div>
    </button>
  )
}
