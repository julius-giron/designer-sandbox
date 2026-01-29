import React from 'react'
import { cn } from '../../../utils/cn'

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className={cn(
          'absolute w-32 h-32 rounded-full',
          'bg-gradient-to-br from-[#004777]/30 to-[#002244]/15',
          'blur-2xl animate-float',
          'top-[10%] right-[15%]'
        )}
      />
      <div
        className={cn(
          'absolute w-24 h-24 rotate-45',
          'bg-gradient-to-br from-[#003566]/25 to-transparent',
          'blur-xl animate-float-delayed',
          'bottom-[25%] left-[8%]'
        )}
      />
      <div
        className={cn(
          'absolute w-20 h-20 rounded-full',
          'bg-gradient-to-br from-[#004777]/25 to-transparent',
          'blur-xl animate-float',
          'top-[40%] left-[25%]'
        )}
        style={{ animationDelay: '1s' }}
      />
      <div
        className={cn(
          'absolute w-16 h-16',
          'bg-gradient-to-br from-[#002244]/20 to-transparent',
          'blur-lg animate-float-delayed',
          'bottom-[15%] right-[25%]'
        )}
        style={{ animationDelay: '3s' }}
      />
    </div>
  )
}
