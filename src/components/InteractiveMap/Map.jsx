import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { CANVAS, BUILDINGS, PARKINGS } from '../../data/locations'

// SVG usa Y hacia abajo y Leaflet hacia arriba: se invierte acá y en ningún otro lado.
const toLatLng = ([x, y]) => [CANVAS.height - y, x]
const BOUNDS = [[0, 0], [CANVAS.height, CANVAS.width]]
const asset = (path) => import.meta.env.BASE_URL + path

// Resolución del mapa unificado respecto del viewBox. Más alto = más nítido y más memoria.
const SCALE = 2.5

const loadImage = (path) => new Promise((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = () => reject(new Error(`No se pudo cargar ${path}`))
  img.src = asset(path)
})

// Dibuja una sola vez todas las capas en un PNG, para que el celular mueva una única imagen.
async function composeMap() {
  const paths = [CANVAS.base, ...PARKINGS.map((p) => p.svg), ...BUILDINGS.map((b) => b.svg)]
  const images = await Promise.all(paths.map(loadImage))
  const canvas = document.createElement('canvas')
  canvas.width = CANVAS.width * SCALE
  canvas.height = CANVAS.height * SCALE
  const ctx = canvas.getContext('2d')
  images.forEach((img) => ctx.drawImage(img, 0, 0, canvas.width, canvas.height))
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(URL.createObjectURL(blob)) : reject(new Error('No se pudo generar el mapa')))))
}

const HIDDEN = { color: '#b45309', weight: 0, fillOpacity: 0 }
const ACTIVE = { color: '#b45309', weight: 5, fillOpacity: 0.3 }

export default function Map({ selected, origin, route, onBuilding, onParking }) {
  const el = useRef(null)
  const api = useRef(null)
  const handlers = useRef({})
  handlers.current = { onBuilding, onParking }

  useEffect(() => {
    const map = L.map(el.current, { crs: L.CRS.Simple, zoomSnap: 0.25, maxZoom: 2, maxBounds: BOUNDS, maxBoundsViscosity: 0.8, attributionControl: false, zoomControl: false })
    L.control.zoom({ position: 'topright' }).addTo(map)
    const hotspot = (shape, onClick) => L.polygon(shape.map(toLatLng), HIDDEN).on('click', onClick).addTo(map)

    let url = null
    let disposed = false
    composeMap()
      .then((result) => {
        if (disposed) return URL.revokeObjectURL(result)
        url = result
        L.imageOverlay(url, BOUNDS).addTo(map)
      })
      .catch(console.error)

    const parkings = Object.fromEntries(PARKINGS.map((p) => [p.id, hotspot(p.shape, () => handlers.current.onParking(p.id))]))
    const buildings = Object.fromEntries(BUILDINGS.map((b) => [b.id, hotspot(b.shape, () => handlers.current.onBuilding(b.id))]))
    const routeLayer = L.layerGroup().addTo(map)

    const fitAll = () => {
      map.invalidateSize()
      map.setMinZoom(-5)
      map.setMinZoom(map.getBoundsZoom(BOUNDS))
    }
    map.fitBounds(BOUNDS)
    fitAll()
    const observer = new ResizeObserver(fitAll)
    observer.observe(el.current)
    api.current = { map, parkings, buildings, routeLayer }
    return () => {
      disposed = true
      observer.disconnect()
      map.remove()
      if (url) URL.revokeObjectURL(url)
    }
  }, [])

  useEffect(() => {
    const { map, parkings, buildings, routeLayer } = api.current
    Object.entries(buildings).forEach(([id, area]) => area.setStyle(id === selected?.buildingId ? ACTIVE : HIDDEN))
    Object.entries(parkings).forEach(([id, area]) => area.setStyle(id === origin?.id ? ACTIVE : HIDDEN))
    routeLayer.clearLayers()

    // Espera un cuadro para que el panel ya haya cambiado el tamaño del mapa.
    const frame = requestAnimationFrame(() => {
      map.invalidateSize()
      if (route) {
        const points = route.map(toLatLng)
        L.polyline(points, { color: '#fff', weight: 11, interactive: false }).addTo(routeLayer)
        L.polyline(points, { color: '#c2410c', weight: 6, interactive: false }).addTo(routeLayer)
        const marker = (point, color, label) =>
          L.circleMarker(point, { radius: 10, color: '#fff', weight: 3, fillColor: color, fillOpacity: 1 })
            .bindTooltip(label, { permanent: true, direction: 'top', offset: [0, -10] })
            .addTo(routeLayer)
        marker(points[0], '#1d4ed8', 'Estás acá')
        marker(points.at(-1), '#c2410c', selected.name)
        map.fitBounds(points, { padding: [50, 50], maxZoom: map.getMinZoom() + 1.5 })
      } else if (selected) {
        const building = BUILDINGS.find((b) => b.id === selected.buildingId)
        map.fitBounds(building.shape.map(toLatLng), { padding: [40, 40], maxZoom: map.getMinZoom() + 1.25 })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [selected, origin, route])

  return <div ref={el} className="h-full w-full" aria-label="Mapa de La Aldea" />
}