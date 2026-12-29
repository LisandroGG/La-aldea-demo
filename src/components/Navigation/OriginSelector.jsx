export default function OriginSelector({ origins, onChoose, onCancel }) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold">¿Dónde estás?</h2>
      <div className="grid grid-cols-2 gap-2">
        {origins.map((o) => (
          <button key={o.id} onClick={() => onChoose(o.id)} className="min-h-11 rounded-lg border border-stone-400 px-2 py-2 text-left">{o.name}</button>
        ))}
      </div>
      <button onClick={onCancel} className="min-h-11 underline">Cancelar</button>
    </div>
  )
}
