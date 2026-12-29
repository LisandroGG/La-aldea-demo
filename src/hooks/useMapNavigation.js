import { useMemo, useState } from 'react'
import { BUSINESSES } from '../data/businesses'
import { PARKINGS, POINTS } from '../data/locations'
import { NODES, EDGES } from '../data/navigation'
import { findPath } from '../utils/pathfinding'

export function useMapNavigation() {
  const [selectedId, setSelectedId] = useState(null)
  const [originId, setOriginId] = useState(null)
  const [picking, setPicking] = useState(false)

  const selected = BUSINESSES.find((b) => b.id === selectedId) ?? null
  const origins = [...POINTS, ...PARKINGS, ...BUSINESSES.filter((b) => b.id !== selectedId)]
  const origin = origins.find((o) => o.id === originId) ?? null

  const route = useMemo(() => {
    if (!selected || !origin) return null
    const path = findPath(NODES, EDGES, origin.nodeId, selected.nodeId)
    return path && path.map((id) => NODES[id])
  }, [selectedId, originId])

  const cancelRoute = () => { setOriginId(null); setPicking(false) }
  const select = (id) => { setSelectedId(id); cancelRoute() }
  const chooseOrigin = (id) => { setOriginId(id); setPicking(false) }

  return { selected, origin, origins, route, picking, select, chooseOrigin, cancelRoute, startPicking: () => setPicking(true) }
}
