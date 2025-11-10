import {
  Anchor,
  Button,
  H1,
  Paragraph,
  Separator,
  Sheet,
  SwitchRouterButton,
  SwitchThemeButton,
  useToastController,
  XStack,
  YStack,
  ScrollView,
  Spinner,
} from '@my/ui'
import { ChevronDown, ChevronUp, X } from '@tamagui/lucide-icons'
import { useState, useEffect } from 'react'
import { Platform } from 'react-native'
import { useLink } from 'solito/navigation'
import { Link } from 'expo-router'
import type { ParadeLineData } from 'app/utils/types.d.ts'
import { getBusStops } from 'app/utils/bus'
import { BusStop } from 'app/components/line-bus'

const BUSSTOPS = ['1122', '557']
const PUSH_TIMEOUT = 4000

export function HomeScreen({ pagesMode = false }: { pagesMode?: boolean }) {
  const [data, setData] = useState<{ [key: string]: ParadeLineData } | null>(null)
  const [live, setLive] = useState(true)
  const [fetching, setFetching] = useState(false)

  const askBusStops = async (busStops: string[], setData: Function) => {
    if (live) {
      await getBusStops(busStops, setData, activeSpinner, inactiveSpinner)
    }
    setTimeout(() => {
      askBusStops(busStops, setData)
    }, PUSH_TIMEOUT)
  }

  const activeSpinner = () => {
    setFetching(true)
  }

  const inactiveSpinner = () => {
    setFetching(false)
  }

  useEffect(() => {
    askBusStops(BUSSTOPS, setData)
  }, [])

  return (
    <YStack flex={1} items="center" gap="$8" p="$2" bg="$background">
      <XStack
        position="absolute"
        width="100%"
        t="$6"
        gap="$6"
        justify="center"
        flexWrap="wrap"
        $sm={{ position: 'relative', t: 0 }}
      >
        {Platform.OS === 'web' && (
          <>
            <SwitchRouterButton pagesMode={pagesMode} />
            <SwitchThemeButton />
          </>
        )}
      </XStack>

      <YStack flex={1} gap="$4" width="100%">
        <XStack>
          <H1 text="center" color="$color12">
            TMB
          </H1>
        </XStack>
        <ScrollView flex={1}>
          <YStack gap="$1">
            {data &&
              Object.keys(data).map((key, index) => {
                const parada = data[key]
                return (
                  <YStack key={index} gap="$2">
                    <BusStop data={parada.parades[0]} />
                    <Separator />
                  </YStack>
                )
              })}
          </YStack>
          {/* <Paragraph>{JSON.stringify(data)}</Paragraph> */}
        </ScrollView>
        <XStack justify="center">
          <Link href="/about" asChild>
            <Button>Més informació i fonts</Button>
          </Link>
        </XStack>
      </YStack>
    </YStack>
  )
}
