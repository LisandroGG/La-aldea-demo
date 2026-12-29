import Map from './components/InteractiveMap/Map'
import BusinessSearch from './components/Business/BusinessSearch'
import BusinessCard from './components/Business/BusinessCard'
import OriginSelector from './components/Navigation/OriginSelector'
import { BUSINESSES } from './data/businesses'
import { useMapNavigation } from './hooks/useMapNavigation'

export default function App() {
  const nav = useMapNavigation()
  const { selected, origin, route, picking } = nav

  const onBuilding = (buildingId) => {
    const business = BUSINESSES.find((b) => b.buildingId === buildingId)
    if (business) nav.select(business.id)
  }
  // Con un destino elegido, tocar un estacionamiento lo marca como origen.
  const onParking = (id) => selected && nav.chooseOrigin(id)

  return (
    <div className="flex h-dvh flex-col bg-white text-stone-900 md:flex-row">
      <main className="relative isolate min-h-0 flex-1">
        <Map selected={selected} origin={origin} route={route} onBuilding={onBuilding} onParking={onParking} />
      </main>
      <aside className="max-h-[45dvh] overflow-y-auto border-t border-stone-300 p-4 md:order-first md:max-h-none md:w-80 md:border-r md:border-t-0">
        <h1 className="mb-3 hidden text-2xl font-bold text-emerald-900 md:block">La Aldea</h1>
        {picking ? (
          <OriginSelector origins={nav.origins} onChoose={nav.chooseOrigin} onCancel={nav.cancelRoute} />
        ) : route ? (
          <div className="space-y-3">
            <p>De <strong>{origin.name}</strong> a <strong>{selected.name}</strong></p>
            <div className="flex gap-2">
              <button onClick={nav.startPicking} className="min-h-11 rounded-lg border border-stone-400 px-4">Cambiar origen</button>
              <button onClick={nav.cancelRoute} className="min-h-11 rounded-lg bg-emerald-900 px-4 text-white">Cancelar recorrido</button>
            </div>
          </div>
        ) : selected ? (
          <BusinessCard business={selected} onRoute={nav.startPicking} onClose={() => nav.select(null)} />
        ) : (
          <BusinessSearch onSelect={nav.select} />
        )}
      </aside>
    </div>
  )
}
