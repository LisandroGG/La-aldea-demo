export default function BusinessCard({ business, onRoute, onClose }) {
  const link = 'flex min-h-11 items-center rounded-lg border border-stone-400 px-4'
  return (
    <article className="space-y-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{business.name}</h2>
          <p className="text-sm text-stone-600">{business.category}</p>
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="h-11 w-11 text-2xl">×</button>
      </div>
      <p>{business.description}</p>
      <div className="flex flex-wrap gap-2">
        <button onClick={onRoute} className="min-h-11 rounded-lg bg-emerald-900 px-5 font-semibold text-white">Cómo llegar</button>
        {business.instagram && <a className={link} href={business.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        {business.whatsapp && <a className={link} href={business.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>}
      </div>
    </article>
  )
}
