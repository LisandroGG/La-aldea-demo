// Dijkstra. Devuelve la lista de ids de nodos, o null si no hay camino.
export function findPath(nodes, edges, start, end) {
  if (!nodes[start] || !nodes[end]) return null
  const graph = Object.fromEntries(Object.keys(nodes).map((id) => [id, []]))
  for (const [a, b] of edges) {
    const d = Math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1])
    graph[a].push([b, d])
    graph[b].push([a, d])
  }
  const dist = { [start]: 0 }
  const prev = {}
  const pending = new Set(Object.keys(nodes))
  while (pending.size) {
    let current = null
    for (const id of pending) {
      if (dist[id] !== undefined && (current === null || dist[id] < dist[current])) current = id
    }
    if (current === null) return null
    if (current === end) break
    pending.delete(current)
    for (const [next, d] of graph[current]) {
      const total = dist[current] + d
      if (dist[next] === undefined || total < dist[next]) {
        dist[next] = total
        prev[next] = current
      }
    }
  }
  const path = [end]
  while (path[0] !== start) path.unshift(prev[path[0]])
  return path
}
