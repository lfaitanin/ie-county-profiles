import { useState, useMemo } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { COUNTIES, STATE_AVGS, type County, type SortKey, type Province_ } from './data/counties'
import './index.css'

// ── Helpers ────────────────────────────────────────────────────────────────
function fmt(n: number) { return n.toLocaleString('en-IE') }
function fmtEur(n: number) { return '€' + Math.round(n).toLocaleString('en-IE') }
function density(c: County) { return c.population / c.area_km2 }
function affordability(c: County) { return (c.rent_monthly * 12) / (c.earnings_weekly * 52) }

function scoreBadge(value: number, avg: number, lowerIsBetter = false) {
  const ratio = value / avg
  const good = lowerIsBetter ? ratio < 0.85 : ratio > 1.1
  const bad  = lowerIsBetter ? ratio > 1.15 : ratio < 0.9
  if (good) return 'bg-green-100 text-green-700'
  if (bad)  return 'bg-red-100 text-red-700'
  return 'bg-gray-100 text-gray-600'
}

const PROVINCE_COLORS: Record<string, string> = {
  Leinster: 'bg-blue-100 text-blue-700',
  Munster:  'bg-amber-100 text-amber-700',
  Connacht: 'bg-green-100 text-green-700',
  Ulster:   'bg-purple-100 text-purple-700',
}

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'name',            label: 'Name' },
  { key: 'population',      label: 'Population' },
  { key: 'rent_monthly',    label: 'Rent' },
  { key: 'earnings_weekly', label: 'Earnings' },
  { key: 'affordability',   label: 'Affordability' },
  { key: 'crime_rate',      label: 'Crime Rate' },
  { key: 'density',         label: 'Density' },
]

const PROVINCES: Province_[] = ['All', 'Leinster', 'Munster', 'Connacht', 'Ulster']

function getSortValue(c: County, key: SortKey): number | string {
  if (key === 'name')            return c.name
  if (key === 'population')      return c.population
  if (key === 'rent_monthly')    return c.rent_monthly
  if (key === 'earnings_weekly') return c.earnings_weekly
  if (key === 'crime_rate')      return c.crime_rate
  if (key === 'affordability')   return affordability(c)
  if (key === 'density')         return density(c)
  return c.name
}

// ── County card ────────────────────────────────────────────────────────────
function CountyCard({ c, onClick }: { c: County; onClick: () => void }) {
  const afford = affordability(c)
  const den = density(c)

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-gray-200 rounded-2xl p-4 hover:border-green-400 hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-gray-900 text-base group-hover:text-green-700 transition-colors">{c.name}</h3>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${PROVINCE_COLORS[c.province]}`}>
            {c.province}
          </span>
        </div>
        <span className="text-xs text-gray-400 font-mono">{fmt(c.population)}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Avg Rent</p>
          <p className="font-bold text-gray-900 text-sm">{fmtEur(c.rent_monthly)}/mo</p>
          <p className={`text-[9px] font-semibold mt-0.5 px-1.5 py-0.5 rounded-full inline-block ${
            scoreBadge(c.rent_monthly, STATE_AVGS.rent_monthly, true)
          }`}>
            {c.rent_monthly < STATE_AVGS.rent_monthly ? '▼ below avg' : '▲ above avg'}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Earnings</p>
          <p className="font-bold text-gray-900 text-sm">{fmtEur(c.earnings_weekly)}/wk</p>
          <p className={`text-[9px] font-semibold mt-0.5 px-1.5 py-0.5 rounded-full inline-block ${
            scoreBadge(c.earnings_weekly, STATE_AVGS.earnings_weekly)
          }`}>
            {c.earnings_weekly > STATE_AVGS.earnings_weekly ? '▲ above avg' : '▼ below avg'}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Crime /100k</p>
          <p className="font-bold text-gray-900 text-sm">{c.crime_rate.toFixed(0)}</p>
          <p className={`text-[9px] font-semibold mt-0.5 px-1.5 py-0.5 rounded-full inline-block ${
            scoreBadge(c.crime_rate, STATE_AVGS.crime_rate, true)
          }`}>
            {c.crime_rate < STATE_AVGS.crime_rate ? '▼ below avg' : '▲ above avg'}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Affordability</p>
          <p className="font-bold text-gray-900 text-sm">{(afford * 100).toFixed(0)}%</p>
          <p className="text-[9px] text-gray-400 mt-0.5">rent / income</p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400">
        <span>{c.area_km2.toLocaleString()} km² · {den.toFixed(0)} ppl/km²</span>
        <span className="text-green-600 font-medium group-hover:underline">View →</span>
      </div>
    </button>
  )
}

// ── County detail modal ────────────────────────────────────────────────────
function CountyDetail({ c, onClose }: { c: County; onClose: () => void }) {
  const afford = affordability(c)
  const den = density(c)
  const annualRent = c.rent_monthly * 12
  const annualEarnings = c.earnings_weekly * 52

  const metrics = [
    { label: 'Population (Census 2022)', value: fmt(c.population), sub: `${den.toFixed(0)} people/km²` },
    { label: 'Area', value: `${c.area_km2.toLocaleString()} km²`, sub: '' },
    { label: 'Median weekly earnings', value: fmtEur(c.earnings_weekly), sub: `${fmtEur(annualEarnings)}/yr · CSO 2024` },
    { label: 'Average monthly rent', value: fmtEur(c.rent_monthly), sub: `${fmtEur(annualRent)}/yr · ${c.rent_yoy > 0 ? '+' : ''}${c.rent_yoy}% YoY` },
    { label: 'Rent-to-income ratio', value: `${(afford * 100).toFixed(1)}%`, sub: afford > 0.3 ? '⚠️ Over 30% threshold' : '✅ Under 30% threshold' },
    { label: 'Crime rate', value: `${c.crime_rate.toFixed(0)} /100k`, sub: 'Annual avg 2024 · CSO CJQ06' },
  ]

  const vsState = [
    { label: 'vs. State earnings', val: c.earnings_weekly, avg: STATE_AVGS.earnings_weekly, higher: 'better' as const },
    { label: 'vs. State rent',     val: c.rent_monthly,    avg: STATE_AVGS.rent_monthly,    higher: 'worse'  as const },
    { label: 'vs. State crime',    val: c.crime_rate,      avg: STATE_AVGS.crime_rate,      higher: 'worse'  as const },
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center p-0 md:p-4" onClick={onClose}>
      <div
        className="w-full md:max-w-lg bg-white rounded-t-2xl md:rounded-2xl shadow-2xl overflow-y-auto"
        style={{ maxHeight: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Drag handle mobile */}
        <div className="md:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-bold text-xl text-gray-900">{c.name}</h2>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PROVINCE_COLORS[c.province]}`}>
              {c.province}
            </span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100">
            ×
          </button>
        </div>

        {/* Metrics */}
        <div className="px-6 py-4 space-y-1">
          {metrics.map(m => (
            <div key={m.label} className="flex items-start justify-between py-2.5 border-b border-gray-50">
              <div>
                <p className="text-sm text-gray-500">{m.label}</p>
                {m.sub && <p className="text-xs text-gray-400 mt-0.5">{m.sub}</p>}
              </div>
              <p className="font-bold text-gray-900 text-sm ml-4 text-right shrink-0">{m.value}</p>
            </div>
          ))}
        </div>

        {/* vs State average bars */}
        <div className="px-6 pb-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-3">vs. State Average</p>
          {vsState.map(m => {
            const pct = Math.round(((m.val - m.avg) / m.avg) * 100)
            const positive = pct >= 0
            const good = (m.higher === 'better' && positive) || (m.higher === 'worse' && !positive)
            return (
              <div key={m.label} className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600">{m.label}</span>
                  <span className={`text-xs font-bold ${good ? 'text-green-600' : 'text-red-500'}`}>
                    {positive ? '+' : ''}{pct}%
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden relative">
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300" />
                  <div
                    className={`h-full rounded-full absolute top-0 ${good ? 'bg-green-400' : 'bg-red-400'}`}
                    style={{
                      width: `${Math.min(Math.abs(pct) * 1.5, 50)}%`,
                      left: positive ? '50%' : undefined,
                      right: !positive ? '50%' : undefined,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Links */}
        <div className="px-6 pb-6 flex flex-wrap gap-2">
          <a
            href={`https://ie-crime-map.vercel.app?county=${encodeURIComponent(c.name)}&year=2024`}
            target="_blank" rel="noopener noreferrer"
            className="text-xs bg-slate-800 text-white px-3 py-2 rounded-lg hover:bg-slate-700 transition-colors"
          >
            🚔 Crime map →
          </a>
          <a
            href="https://ie-rent-tracker.vercel.app"
            target="_blank" rel="noopener noreferrer"
            className="text-xs bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            🏠 Rent tracker →
          </a>
        </div>
      </div>
    </div>
  )
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortAsc, setSortAsc] = useState(true)
  const [province, setProvince] = useState<Province_>('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<County | null>(null)

  const filtered = useMemo(() => {
    let list = [...COUNTIES]
    if (province !== 'All') list = list.filter(c => c.province === province)
    if (search.trim()) list = list.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    list.sort((a, b) => {
      const av = getSortValue(a, sortKey)
      const bv = getSortValue(b, sortKey)
      const cmp = typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number)
      return sortAsc ? cmp : -cmp
    })
    return list
  }, [sortKey, sortAsc, province, search])

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(a => !a)
    else { setSortKey(key); setSortAsc(key === 'name') }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🗺️</span>
            <div>
              <h1 className="font-bold text-sm text-gray-900 leading-tight">County Profiles</h1>
              <p className="text-[10px] text-gray-400">Ireland · All 26 counties · 2024–2025 data</p>
            </div>
          </div>
          <a href="https://irishventures.ie" className="text-xs text-green-700 hover:text-green-600 font-medium">
            🍀 irishventures.ie
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">

        {/* Hero */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Compare Every County in Ireland</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Rent, earnings, crime rate and population density — official CSO &amp; RTB data for all 26 counties.
          </p>
        </div>

        {/* State averages strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'State avg rent',     value: fmtEur(Math.round(STATE_AVGS.rent_monthly)) + '/mo' },
            { label: 'State avg earnings', value: fmtEur(Math.round(STATE_AVGS.earnings_weekly)) + '/wk' },
            { label: 'State avg crime',    value: STATE_AVGS.crime_rate.toFixed(0) + '/100k' },
            { label: 'State avg density',  value: STATE_AVGS.population_density.toFixed(0) + ' ppl/km²' },
          ].map(s => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-3 text-center">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">{s.label}</p>
              <p className="font-bold text-gray-900">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search county..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-green-200 bg-white"
          />
          <div className="flex gap-1.5 flex-wrap">
            {PROVINCES.map(p => (
              <button
                key={p}
                onClick={() => setProvince(p)}
                className={`text-xs px-3 py-2 rounded-xl font-medium transition-colors ${
                  province === p
                    ? 'bg-green-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-green-400'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Sort controls */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
          <span className="text-xs text-gray-400 shrink-0">Sort:</span>
          {SORT_OPTIONS.map(s => (
            <button
              key={s.key}
              onClick={() => toggleSort(s.key)}
              className={`text-xs px-2.5 py-1.5 rounded-lg shrink-0 font-medium transition-colors whitespace-nowrap ${
                sortKey === s.key
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {s.label}{sortKey === s.key ? (sortAsc ? ' ↑' : ' ↓') : ''}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mb-3">{filtered.length} counties</p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(c => (
            <CountyCard key={c.slug} c={c} onClick={() => setSelected(c)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">🗺️</p>
            <p>No counties match your search.</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-center text-xs text-gray-400 space-y-1">
          <p>
            Data:{' '}
            <a href="https://www.cso.ie" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">CSO</a>
            {' '}(Census 2022, Earnings 2024, Crime CJQ06) ·{' '}
            <a href="https://www.rtb.ie" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">RTB</a>
            {' '}(Rent ~Q1 2025)
          </p>
          <p>Built by <span className="text-gray-600 font-medium">Luiz Faitanin</span> · {new Date().getFullYear()} · <a href="https://irishventures.ie" className="underline hover:text-gray-600">irishventures.ie</a></p>
        </div>
      </main>

      {selected && <CountyDetail c={selected} onClose={() => setSelected(null)} />}
      <Analytics />
    </div>
  )
}
