import { Stack } from 'expo-router'
import { YStack, Text, Button } from 'tamagui'
import { Linking } from 'react-native'

export default function AboutScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url)
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Més informació i fonts',
        }}
      />
      <YStack flex={1} padding="$4" space="$4">
        <Text fontSize="$6" fontWeight="bold">
          Més informació i fonts
        </Text>

        <Text fontSize="$4" fontWeight="bold">
          Avís legal / Legal Disclaimer
        </Text>

        <Text>
          Català: Aquesta aplicació no està afiliada ni disposa del suport oficial de Transports
          Metropolitans de Barcelona (TMB). Dades proporcionades per TMB, via la seva API.
        </Text>

        <Text>
          English: This app is not affiliated with or endorsed by Transports Metropolitans de
          Barcelona (TMB). Data provided by TMB, via their API.
        </Text>

        <Text fontSize="$4" fontWeight="bold">
          Fonts oficials / Official Sources
        </Text>

        <Button
          onPress={() =>
            openLink(
              'https://www.tmb.cat/ca/tmb-app-i-altres-aplicacions/eines-per-a-desenvolupadors'
            )
          }
        >
          API TMB (desenvolupadors)
        </Button>

        <Button onPress={() => openLink('https://www.tmb.cat')}>
          Lloc web TMB: https://www.tmb.cat
        </Button>

        <Text fontSize="$4" fontWeight="bold">
          Projecte / Project
        </Text>

        <Text>El codi d'aquesta aplicació és lliure i pot ser consultat a:</Text>

        <Button onPress={() => openLink('https://github.com/agustim/tmbgui')}>
          https://github.com/agustim/tmbgui
        </Button>
      </YStack>
    </>
  )
}
