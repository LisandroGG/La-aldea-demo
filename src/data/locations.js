// Coordenadas en el sistema del viewBox: origen arriba a la izquierda.
export const CANVAS = { width: 1004, height: 726, base: 'map/mapa.svg' }

export const BUILDINGS = [
  {"id":"gym","svg":"map/buildings/gym.svg","shape":[[123,142],[195,138],[182,243],[111,235]]},
  {"id":"fuegos","svg":"map/buildings/fuegos.svg","shape":[[255,193],[322,227],[297,266],[226,233]]},
  {"id":"balcony","svg":"map/buildings/balcony.svg","shape":[[413,135],[477,131],[473,224],[409,220]]},
  {"id":"zomer","svg":"map/buildings/zomer.svg","shape":[[509,144],[570,146],[568,219],[506,217]]},
  {"id":"linen","svg":"map/buildings/linen.svg","shape":[[587,147],[651,148],[650,228],[585,226]]},
  {"id":"garage","svg":"map/buildings/garage.svg","shape":[[662,145],[771,152],[767,217],[662,212]]},
  {"id":"sol","svg":"map/buildings/sol.svg","shape":[[712,231],[777,232],[780,268],[785,278],[786,317],[716,316],[712,264]]},
  {"id":"juanas","svg":"map/buildings/juanas.svg","shape":[[652,231],[703,268],[663,313],[645,298],[628,318],[603,302],[621,281],[608,272]]},
  {"id":"mina","svg":"map/buildings/mina.svg","shape":[[502,236],[531,233],[531,224],[572,224],[572,295],[563,295],[563,305],[535,305],[535,295],[498,294]]},
  {"id":"locale","svg":"map/buildings/locale.svg","shape":[[634,366],[667,380],[640,424],[608,408]]},
  {"id":"culto","svg":"map/buildings/culto.svg","shape":[[668,379],[737,413],[751,401],[783,423],[773,436],[786,450],[771,473],[759,465],[748,481],[647,431]]},
  {"id":"holi","svg":"map/buildings/holi.svg","shape":[[450,414],[504,414],[505,394],[553,394],[553,416],[568,417],[567,466],[478,460],[478,450],[447,449]]},
  {"id":"monthy","svg":"map/buildings/monthy.svg","shape":[[449,492],[486,493],[489,469],[555,471],[556,479],[576,479],[578,539],[558,536],[557,546],[445,542]]},
  {"id":"quincha","svg":"map/buildings/quincha.svg","shape":[[212,285],[295,288],[293,330],[208,326]]},
  {"id":"reformer","svg":"map/buildings/reformer.svg","shape":[[204,333],[292,336],[292,360],[289,365],[288,397],[198,395],[201,357]]},
  {"id":"blue","svg":"map/buildings/blue.svg","shape":[[267,409],[361,414],[354,457],[254,457]]},
  {"id":"surenas","svg":"map/buildings/surenas.svg","shape":[[173,471],[264,474],[258,530],[159,520]]},
  {"id":"gillegan","svg":"map/buildings/gillegan.svg","shape":[[181,537],[320,529],[314,602],[172,598]]},
  {"id":"sauces","svg":"map/buildings/sauces.svg","shape":[[44,555],[142,559],[126,664],[30,653]]},
  {"id":"apatheia","svg":"map/buildings/apatheia.svg","shape":[[135,618],[320,624],[312,678],[131,668]]},
]

export const PARKINGS = [
  {"id":"est-a","name":"Estacionamiento A","nodeId":"pa","svg":"map/parking/estacionamiento-a.svg","shape":[[365,548],[759,556],[755,680],[348,662]]},
  {"id":"est-b","name":"Estacionamiento B","nodeId":"pb","svg":"map/parking/estacionamiento-b.svg","shape":[[409,82],[879,98],[922,492],[819,488],[791,139],[408,125]]},
  {"id":"est-c","name":"Estacionamiento C","nodeId":"pc","svg":"map/parking/estacionamiento-c.svg","shape":[[589,440],[749,504],[750,549],[591,544]]},
]

export const POINTS = [
  {"id":"acceso","name":"Acceso (entrada y salida)","nodeId":"ent"},
  {"id":"sanitarios","name":"Sanitarios (a confirmar)","nodeId":"wc"},
]
