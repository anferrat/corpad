import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native'
import { globalStyle } from '../styles/styles'

import { Authorization } from '../features/authorization'

const AuthorizationScreen = () => {
    return (
        <SafeAreaView
            style={[globalStyle.screen, styles.centered]}
            edges={['left', 'right', 'bottom']}>
            <Authorization />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    centered: {
        justifyContent: 'center'
    }
})

export default AuthorizationScreen
