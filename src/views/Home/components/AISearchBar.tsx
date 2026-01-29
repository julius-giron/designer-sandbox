import React, { useState, useRef, useEffect } from 'react'
import { Search, Send, Sparkles } from 'lucide-react'
import { cn } from '../../../utils/cn'

const EXAMPLE_PROMPTS = [
  "What moments are trending this week?",
  "Show me brand safety insights for my campaign",
  "What's happening in sports culture?",
  "Find creators talking about sustainability",
]

interface AISearchBarProps {
  placeholder?: string
  onSubmit?: (query: string) => void
  className?: string
  darkMode?: boolean
}

export function AISearchBar({
  placeholder = 'What do you want to learn about?',
  onSubmit,
  className,
  darkMode = false,
}: AISearchBarProps) {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && onSubmit) {
      onSubmit(query.trim())
      setIsFocused(false)
    }
  }

  const handlePromptClick = (prompt: string) => {
    setQuery(prompt)
    if (onSubmit) {
      onSubmit(prompt)
      setIsFocused(false)
    }
  }

  const handleContainerClick = () => {
    setIsFocused(true)
    inputRef.current?.focus()
  }

  return (
    <div ref={containerRef} className={cn('w-full relative', className)}>
      <form onSubmit={handleSubmit}>
        <div
          onClick={handleContainerClick}
          className={cn(
            'flex items-center rounded-xl cursor-text',
            darkMode
              ? 'bg-white/10 border-white/25 backdrop-blur-sm'
              : 'bg-white border-[#E5E7EB]',
            'border transition-all duration-300 ease-out',
            isFocused
              ? darkMode
                ? 'bg-white/15 border-[#0077B6] shadow-[0_0_0_3px_rgba(0,119,182,0.3)]'
                : 'shadow-[0_4px_12px_rgba(0,0,0,0.08)] border-[#0077B6]'
              : darkMode
                ? 'hover:border-white/40'
                : 'hover:border-[#D1D5DB]'
          )}
        >
          <div className="flex items-center pl-5">
            <Search className={cn(
              'w-5 h-5 transition-colors duration-200',
              isFocused ? (darkMode ? 'text-white' : 'text-[#0077B6]') : (darkMode ? 'text-white/60' : 'text-[#9CA3AF]')
            )} />
          </div>

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder={placeholder}
            autoComplete="off"
            className={cn(
              'flex-1 px-4 bg-transparent border-none outline-none',
              darkMode ? 'text-white placeholder:text-white/80' : 'text-[#1A1A1A] placeholder:text-[#9CA3AF]',
              'transition-all duration-300',
              isFocused ? 'py-5 text-[16px]' : 'py-4 text-[15px]'
            )}
          />

          <div className="flex items-center gap-2 pr-4">
            <button
              type="submit"
              disabled={!query.trim()}
              className={cn(
                'flex items-center justify-center rounded-full transition-all duration-150',
                isFocused ? 'w-11 h-11' : 'w-10 h-10',
                query.trim()
                  ? darkMode
                    ? 'bg-[#0077B6] text-white hover:bg-[#006494] hover:shadow-[0_0_15px_rgba(0,119,182,0.5)]'
                    : 'bg-[#0077B6] text-white hover:bg-[#006494] hover:shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                  : darkMode
                    ? 'bg-white/20 text-white/40 cursor-not-allowed'
                    : 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
              )}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </form>

      <div
        className={cn(
          'overflow-hidden transition-all duration-300 ease-out',
          isFocused ? 'max-h-[200px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
        )}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className={cn('w-3.5 h-3.5', darkMode ? 'text-[#0077B6]' : 'text-[#0077B6]')} />
          <span className={cn(
            'text-[12px] font-medium uppercase tracking-wider',
            darkMode ? 'text-white/60' : 'text-[#6B7280]'
          )}>
            Try asking
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((prompt, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handlePromptClick(prompt)}
              className={cn(
                'px-4 py-2.5 text-[13px] rounded-lg',
                darkMode
                  ? 'bg-white/10 border-white/20 text-white/80 hover:bg-[#0077B6]/20 hover:border-[#0077B6]/50 hover:text-white'
                  : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:bg-[#E6F3F9] hover:border-[#0077B6]/30 hover:text-[#0077B6]',
                'border transition-all duration-150'
              )}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
