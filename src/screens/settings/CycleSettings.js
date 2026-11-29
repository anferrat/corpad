import React from 'react'
import { globalStyle } from '../../styles/styles'
import { View } from 'react-native'
import CycleSettings from '../../features/settings/multimeter/cycle_settings'

const SettingsScreen = () => {
    return (
        <View style={globalStyle.screen}>
            <CycleSettings />
        </View>
    )
}

export default SettingsScreen
