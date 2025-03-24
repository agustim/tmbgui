import {
  Anchor,
  Button,
  H3,
  H5,
  Paragraph,
  Separator,
  Sheet,
  SwitchRouterButton,
  SwitchThemeButton,
  useToastController,
  XStack,
  YStack,
  Text,
  Circle,
} from '@my/ui'
import type {
  BusStopTimeAndIdArray,
  LinieTrajectesCompleteData,
  ParadesCompleteData,
} from 'packages/app/utils/types.d.ts'

function BusTimes({ bustimes }: { bustimes: BusStopTimeAndIdArray[] }) {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) =>
        i >= bustimes.length ? (
          <Text pt={20} width="$3" key={i}></Text>
        ) : (
          <Text text="center" width="$3" key={i}>
            {bustimes[i].temps_arribada_minuts}
          </Text>
        )
      )}
    </>
  )
}

function LineBus({ data }: { data: LinieTrajectesCompleteData }) {
  const getBackgroundColorBusNumber = (line: string, id_operador: number) => {
    if (id_operador != 2) {
      return 'yellow'
    }
    if (line.startsWith('H')) {
      return 'blue'
    } else if (line.startsWith('V')) {
      return 'green'
    } else if (line.startsWith('D')) {
      return 'purple'
    } else {
      return 'red'
    }
  }

  const getColorBusNumber = (line: string, id_operador: number) => {
    if (id_operador != 2) {
      return 'black'
    } else {
      return 'white'
    }
  }

  return (
    <YStack gap="$1">
      <XStack gap="$4" pl="$4">
        <Circle
          size={35}
          backgroundColor={`${getBackgroundColorBusNumber(data.nom_linia, data.id_operador)}`}
        >
          <Paragraph
            text="center"
            width="$5"
            color={`${getColorBusNumber(data.nom_linia, data.id_operador)}`}
            fontSize={13}
          >
            {data.nom_linia}
          </Paragraph>
        </Circle>
        <BusTimes bustimes={data.propers_busos}></BusTimes>
      </XStack>
    </YStack>
  )
}

function BusStop({ data }: { data: ParadesCompleteData }) {
  return (
    <YStack gap="$4">
      <H3>
        {data.codi_parada}. {data.nom_parada}
      </H3>
      {data.linies_trajectes.map((line: LinieTrajectesCompleteData, index: number) => (
        <LineBus key={index} data={line} />
      ))}
    </YStack>
  )
}

export { LineBus, BusStop }
