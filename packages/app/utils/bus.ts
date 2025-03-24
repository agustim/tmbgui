// Create module bus

import { ParadeLineData } from './types'

const PUSH_TIMEOUT = 10000

const askBusStops = async (busStops: string[], setData: Function) => {
  await getBusStops(busStops, setData)
  setTimeout(() => {
    askBusStops(busStops, setData)
  }, PUSH_TIMEOUT)
}

const getBusStop = async (idBusStop: string = ''): Promise<ParadeLineData | null> => {
  try {
    const response = await fetch(
      `https://api.tmb.cat/v1/itransit/bus/parades/${idBusStop}?agrupar_desti=true&app_id=4c132798&app_key=8504ae3a636b155724a1c7e140ee039f&numberOfPredictions=2`
    )
    let Parada: ParadeLineData = await response.json()
    if (!Parada) {
      return null
    }
    // Calcular temps_arribar_minuts
    // amb fors anidats
    for (let i = 0; i < Parada.parades.length; i++) {
      for (let j = 0; j < Parada.parades[i].linies_trajectes.length; j++) {
        for (let k = 0; k < Parada.parades[i].linies_trajectes[j].propers_busos.length; k++) {
          Parada.parades[i].linies_trajectes[j].propers_busos[k].temps_arribada_minuts =
            Parada.parades[i].linies_trajectes[j].propers_busos[k].temps_arribada != 0
              ? Math.floor(
                  (Parada.parades[i].linies_trajectes[j].propers_busos[k].temps_arribada -
                    Parada.timestamp) /
                    60000
                )
              : 0
        }
      }
    }
    return Parada
  } catch (error) {
    console.error(error)
    return null
  }
}

const getBusStops = async (list_busstop: string[], setData: Function) => {
  list_busstop.forEach(async (busstop) => {
    const parada = await getBusStop(busstop)
    if (parada && parada.parades.length > 0) {
      setData((prevData) => ({
        ...prevData,
        [parada.parades[0].codi_parada]: parada,
      }))
    } else if (parada && parada.parades.length <= 0) {
      console.log('No hi ha parades')
    }
  })
}

export { askBusStops, getBusStop, getBusStops }
