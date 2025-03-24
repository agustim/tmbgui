interface BusStopData {
  timestamp: number
}

interface ParadesData {
  codi_parada: string
  nom_parada: string
}

interface LinieTrajectesData {
  id_operador: number
  transit_namespace: string
  codi_linia: number
  nom_linia: string
  id_sentit: number
  codi_trajecte: string
  desti_trajecte: string
  propers_busos: BusStopTimeAndIdArray
}

interface BusStopTimeAndIdArray {
  temps_arribada: number
  temps_arribada_minuts?: number
  id_bus: number
}

interface LinieTrajectesCompleteData {
  id_operador: number
  transit_namespace: string
  codi_linia: number
  nom_linia: string
  id_sentit: number
  codi_trajecte: string
  desti_trajecte: string
  propers_busos: BusStopTimeAndIdArray[]
}

interface ParadesCompleteData {
  codi_parada: string
  nom_parada: string
  linies_trajectes: LinieTrajectesCompleteData[]
}

export interface ParadeLineData {
  timestamp: number
  parades: ParadesCompleteData[]
}
