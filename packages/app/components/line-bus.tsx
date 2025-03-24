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
import { ChevronDown, ChevronUp } from '@tamagui/lucide-icons'
import { Platform } from 'react-native'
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
  const getClassBusNumber = (line: string) => {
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

  return (
    <YStack gap="$1">
      <XStack gap="$4" pl="$4">
        <Circle size={35} backgroundColor={`${getClassBusNumber(data.nom_linia)}`}>
          <Paragraph text="center" width="$5" color="white" fontSize={13}>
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
