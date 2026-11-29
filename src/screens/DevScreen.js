import React from 'react'
import { globalStyle } from '../styles/styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button, Text } from '@ui-kitten/components'
import FocusAwareStatusBar from '../components/FocusAwareStatusBar'
import { generateTestPoints, resetDatabase } from '../app/controllers/DevController'
import { setActiveMultimeter, updateSubscriptionStatus } from '../store/actions/settings'
import { useDispatch } from 'react-redux'
import { StyleSheet } from 'react-native'
import { MultimeterTypes } from '../constants/global'
import { connectMultimeter, pairMultimeter } from '../app/controllers/MultimeterController'


const count = 150

const DevScreen = ({ navigation }) => {
  const dispatch = useDispatch()
  const makePremium = () => { dispatch(updateSubscriptionStatus(1, Date.now() + 1000000000), 'https://corpad.ca') }
  const connectFakeMultimeter = async () => {
    await pairMultimeter({ id: 'fake', multimeterType: MultimeterTypes.POKIT, name: 'Pokit Pro' })
    dispatch(setActiveMultimeter(true, 'fake', 'Pokit Pro', MultimeterTypes.POKIT, false))
    await connectMultimeter(100)
  }

  return (
    <SafeAreaView style={globalStyle.screen}>
      <FocusAwareStatusBar barStyle={'dark-content'} backgroundColor='transparent' translucent={true} />
      <Text category='h4' style={styles.title}>Dev. options</Text>
      <Button onPress={() => navigation.goBack()} appearance='ghost'>Back to App</Button>
      <Button onPress={() => generateTestPoints({ count })} appearance='ghost'>Generate {count} test points</Button>
      <Button onPress={resetDatabase} appearance='ghost'>Reset DB</Button>
      <Button onPress={makePremium} appearance='ghost'>Make Premium</Button>
      <Button onPress={connectFakeMultimeter} appearance='ghost'>Connect fake multimeter</Button>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  title: {
    alignSelf: 'center',
    paddingBottom: 24
  }
})

/*


      */

export default DevScreen
