import { useState } from 'react'
import { BUSINESSES, CATEGORIES } from '../../data/businesses'

const normalize = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export default function BusinessSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(null)
  const results = BUSINESSES.filter((b) => (!category || b.category === category) && normalize(b.name).includes(normalize(query)))

  return (
    <div className="space-y-3">
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar un local" aria-label="Buscar un local"
        className="w-full rounded-lg border border-stone-400 px-4 py-3 text-base" />
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => setCategory(category === c ? null : c)}
            className={`min-h-11 rounded-full border px-4 ${category === c ? 'border-emerald-900 bg-emerald-900 text-white' : 'border-stone-400'}`}>
            {c}
          </button>
        ))}
      </div>
      <ul className={`divide-y ${query || category ? '' : 'hidden md:block'}`}>
        {results.map((b) => (
          <li key={b.id}>
            <button onClick={() => onSelect(b.id)} className="w-full py-3 text-left">
              <span className="block font-semibold">{b.name}</span>
              <span className="text-sm text-stone-600">{b.category}</span>
            </button>
          </li>
        ))}
        {!results.length && <li className="py-3">No hay locales con esa búsqueda. Probá con otro nombre o categoría.</li>}
      </ul>
    </div>
  )
}
