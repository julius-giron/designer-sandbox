import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, ChevronRight, MoreHorizontal } from 'lucide-react'
import { cn } from '../../utils/cn'

const mockProfiles = [
  {
    id: '1',
    name: 'Summer Campaign 2024',
    initials: 'SC',
    status: 'Submitted',
    website: 'www.summerbrand.com',
    updated: 'Nov 20, 2024',
    scenarios: 25,
  },
  {
    id: '2',
    name: 'Holiday Launch',
    initials: 'HL',
    status: 'Draft',
    website: 'www.holidaybrand.com',
    updated: 'Nov 18, 2024',
    scenarios: 18,
  },
  {
    id: '3',
    name: 'Q1 Brand Refresh',
    initials: 'Q1',
    status: 'Submitted',
    website: 'www.brand-refresh.com',
    updated: 'Nov 15, 2024',
    scenarios: 32,
  },
]

export function BrandProfiles() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-[900px] mx-auto px-8 py-12">
        <header className="mb-8">
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-widest block mb-3">
            Brand Profiles
          </span>
          <h1 className="text-[32px] font-light tracking-tight text-slate-900 mb-3">
            Cultural decision<br />frameworks
          </h1>
          <p className="text-[15px] text-slate-500 leading-relaxed max-w-xl">
            Each profile defines how your brand should respond to cultural moments, trends, and conversations. Build profiles to ensure brand-safe, culturally relevant decisions.
          </p>
        </header>

        <section className="mb-8">
          <div className="border-t border-slate-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-widest">
                Your Profiles
              </span>
              <span className="text-[13px] text-slate-500">
                {mockProfiles.length} active
              </span>
            </div>

            <div className="space-y-px bg-slate-200 rounded-lg overflow-hidden">
              <Link
                to="/brand-profiles/new"
                className="w-full flex items-center justify-between p-4 text-left bg-slate-50 hover:bg-white transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#0077B6] text-white rounded-lg">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-slate-900 mb-0.5">
                      Create new profile
                    </p>
                    <p className="text-[13px] text-slate-500">
                      25 scenarios · 7 minutes
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
              </Link>

              {mockProfiles.map((profile) => (
                <div
                  key={profile.id}
                  className="w-full flex items-center justify-between p-4 text-left bg-slate-50 hover:bg-white transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-slate-900 text-white text-[13px] font-medium rounded-lg">
                      {profile.initials}
                    </div>
                    <div>
                      <p className="text-[15px] font-medium text-slate-900 mb-0.5">
                        {profile.name}
                      </p>
                      <p className="text-[13px] text-slate-500">
                        Updated {profile.updated} · {profile.scenarios} scenarios
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      'px-2.5 py-1 text-[11px] font-medium rounded-full',
                      profile.status === 'Submitted'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    )}>
                      {profile.status}
                    </span>
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-slate-400" />
                    </button>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="border-t border-slate-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-widest">
                Quick Stats
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-[28px] font-light text-slate-900">{mockProfiles.length}</p>
                <p className="text-[13px] text-slate-500">Total profiles</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-[28px] font-light text-slate-900">75</p>
                <p className="text-[13px] text-slate-500">Scenarios defined</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-[28px] font-light text-slate-900">2</p>
                <p className="text-[13px] text-slate-500">Pending review</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
